import { ChannelType, MessageFlags, PermissionFlagsBits, SlashCommandBuilder } from 'discord.js';
import { pool } from '../../clients/db.js';
import { config } from '../../config.js';
import type { Command } from '../../types/command.js';
import { PHO_COLORS, createPhoEmbed } from '../../utils/embeds.js';
import { logger } from '../../utils/logger.js';
import { requireLink } from '../../utils/requireLink.js';
import { callRpc } from '../../utils/supabaseRpc.js';

interface GuildMembershipResult {
  guild_id: string | null;
  is_owner: boolean;
}

function hasAdminPermission(interaction: Parameters<Command['execute']>[0]): boolean {
  if (!interaction.inCachedGuild()) return false;
  return (
    interaction.member.permissions.has(PermissionFlagsBits.ManageGuild) ||
    interaction.member.roles.cache.has(config.ADMIN_ROLE_ID)
  );
}

export const command: Command = {
  data: new SlashCommandBuilder()
    .setName('guild-logs')
    .setDescription('Configure Discord channels for in-game guild milestone & event logs.')
    .addStringOption((opt) =>
      opt
        .setName('action')
        .setDescription('Choose an action')
        .setRequired(true)
        .addChoices(
          { name: 'Set — Set a guild log channel', value: 'set' },
          { name: 'Clear — Remove a guild log channel', value: 'clear' },
          { name: 'List — Show configured channels', value: 'list' },
        ),
    )
    .addChannelOption((opt) =>
      opt
        .setName('channel')
        .setDescription('[Set] Target text or announcement channel')
        .addChannelTypes(ChannelType.GuildText, ChannelType.GuildAnnouncement)
        .setRequired(false),
    )
    .addStringOption((opt) =>
      opt
        .setName('game_guild_id')
        .setDescription('[Set / Clear] In-game guild ID (omit for server default)')
        .setRequired(false),
    ),

  async execute(interaction) {
    if (!interaction.guildId) {
      await interaction.reply({
        content: 'This command can only be used inside a Discord server.',
        flags: MessageFlags.Ephemeral,
      });
      return;
    }

    const sub = interaction.options.getString('action', true);
    const isAdmin = hasAdminPermission(interaction);

    await interaction.deferReply({ flags: MessageFlags.Ephemeral });

    const explicitGuildId = interaction.options.getString('game_guild_id')?.trim();
    let gameGuildId = explicitGuildId || 'default';

    if (sub !== 'list') {
      if (!isAdmin) {
        const linked = await requireLink(interaction);
        if (!linked) return;

        const membership = await callRpc<GuildMembershipResult>('bot_get_guild_membership', {
          p_account_id: linked.account_id,
        });

        if (!membership.guild_id || !membership.is_owner) {
          await interaction.editReply({
            embeds: [
              createPhoEmbed({
                title: 'Permission Denied',
                description:
                  'Only **in-game guild owners** (or server admins) can configure guild log channels.',
                color: PHO_COLORS.error,
              }),
            ],
          });
          return;
        }

        if (explicitGuildId && explicitGuildId !== membership.guild_id) {
          await interaction.editReply({
            embeds: [
              createPhoEmbed({
                title: 'Permission Denied',
                description: `You can only configure logs for your own guild (\`${membership.guild_id}\`).`,
                color: PHO_COLORS.error,
              }),
            ],
          });
          return;
        }

        gameGuildId = membership.guild_id;
      } else if (!explicitGuildId) {
        // Auto-detect in-game guild for admins when game_guild_id is omitted
        const linked = await callRpc<{ linked: boolean; account_id: string | null }>(
          'bot_get_linked_account',
          { p_discord_user_id: interaction.user.id },
        );

        if (linked.linked && linked.account_id) {
          const membership = await callRpc<GuildMembershipResult>('bot_get_guild_membership', {
            p_account_id: linked.account_id,
          }).catch(() => null);

          if (membership?.guild_id) {
            gameGuildId = membership.guild_id;
          }
        }
      }
    }

    if (sub === 'set') {
      const channel = interaction.options.getChannel('channel');
      if (!channel) {
        await interaction.editReply({
          embeds: [
            createPhoEmbed({
              title: 'Missing Channel',
              description: 'Please provide a `channel` when using `action: Set`.',
              color: PHO_COLORS.warning,
            }),
          ],
        });
        return;
      }
      try {
        await pool.query(
          `INSERT INTO discord_guild_channels (discord_guild_id, game_guild_id, discord_channel_id, configured_by, updated_at)
           VALUES ($1, $2, $3, $4, $5)
           ON CONFLICT (discord_guild_id, game_guild_id)
           DO UPDATE SET discord_channel_id = EXCLUDED.discord_channel_id,
                         configured_by = EXCLUDED.configured_by,
                         updated_at = EXCLUDED.updated_at`,
          [interaction.guildId, gameGuildId, channel.id, interaction.user.id, new Date().toISOString()],
        );
      } catch (error) {
        logger.error('Failed to save discord_guild_channels:', error);
        await interaction.editReply({
          embeds: [
            createPhoEmbed({
              title: 'Save Failed',
              description: 'Could not save the channel configuration.',
              color: PHO_COLORS.error,
            }),
          ],
        });
        return;
      }

      await interaction.editReply({
        embeds: [
          createPhoEmbed({
            title: 'Guild Logs Configured',
            description: `Events for **${gameGuildId}** will now be posted to <#${channel.id}>.`,
            color: PHO_COLORS.success,
          }),
        ],
      });
      return;
    }

    if (sub === 'clear') {
      try {
        await pool.query(
          `DELETE FROM discord_guild_channels
           WHERE discord_guild_id = $1 AND game_guild_id = $2`,
          [interaction.guildId, gameGuildId],
        );
      } catch (error) {
        logger.error('Failed to clear discord_guild_channels:', error);
        await interaction.editReply({
          embeds: [
            createPhoEmbed({
              title: 'Clear Failed',
              description: 'Could not remove the channel configuration.',
              color: PHO_COLORS.error,
            }),
          ],
        });
        return;
      }

      await interaction.editReply({
        embeds: [
          createPhoEmbed({
            title: 'Guild Logs Cleared',
            description: `Removed log channel configuration for **${gameGuildId}**.`,
            color: PHO_COLORS.info,
          }),
        ],
      });
      return;
    }

    if (sub === 'list') {
      let data: { game_guild_id: string; discord_channel_id: string }[] = [];
      try {
        const res = await pool.query<{ game_guild_id: string; discord_channel_id: string }>(
          `SELECT game_guild_id, discord_channel_id
           FROM discord_guild_channels
           WHERE discord_guild_id = $1`,
          [interaction.guildId],
        );
        data = res.rows;
      } catch (error) {
        logger.error('Failed to list discord_guild_channels:', error);
        await interaction.editReply({
          embeds: [
            createPhoEmbed({
              title: 'Error',
              description: 'Could not load configured channels.',
              color: PHO_COLORS.error,
            }),
          ],
        });
        return;
      }

      const lines =
        data.length > 0
          ? data.map((row) => `• **${row.game_guild_id}** → <#${row.discord_channel_id}>`).join('\n')
          : 'No custom channels configured. Falling back to `ANNOUNCEMENTS_CHANNEL_ID`.';

      await interaction.editReply({
        embeds: [
          createPhoEmbed({
            title: 'Configured Guild Log Channels',
            description: lines,
          }),
        ],
      });
    }
  },
};
