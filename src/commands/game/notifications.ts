import { MessageFlags, SlashCommandBuilder } from 'discord.js';
import { pool } from '../../clients/db.js';
import type { Command } from '../../types/command.js';
import { PHO_COLORS, createPhoEmbed } from '../../utils/embeds.js';
import { logger } from '../../utils/logger.js';
import { requireLink } from '../../utils/requireLink.js';

export const command: Command = {
  data: new SlashCommandBuilder()
    .setName('notifications')
    .setDescription('Toggle Discord notifications for The World of Pho on or off.'),

  async execute(interaction) {
    await interaction.deferReply({ flags: MessageFlags.Ephemeral });

    const linked = await requireLink(interaction);
    if (!linked) return;

    const nextState = !linked.notifications_enabled;

    try {
      await pool.query(
        `UPDATE discord_links
         SET notifications_enabled = $1
         WHERE discord_user_id = $2`,
        [nextState, interaction.user.id],
      );
    } catch (error) {
      logger.error('Failed to toggle notifications_enabled:', error);
      const embed = createPhoEmbed({
        title: 'Update Failed',
        description: 'Could not update your notification preference. Please try again later.',
        color: PHO_COLORS.error,
      });
      await interaction.editReply({ embeds: [embed] });
      return;
    }

    const embed = createPhoEmbed({
      title: 'Notifications Updated',
      description: `Discord notifications for **${linked.username}** are now **${nextState ? 'Enabled' : 'Disabled'}**.`,
      color: nextState ? PHO_COLORS.success : PHO_COLORS.info,
    });

    await interaction.editReply({ embeds: [embed] });
  },
};
