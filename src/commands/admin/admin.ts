import {
  ChannelType,
  MessageFlags,
  PermissionFlagsBits,
  SlashCommandBuilder,
  type ChatInputCommandInteraction,
  type GuildMemberRoleManager,
} from 'discord.js';
import { pool } from '../../clients/db.js';
import { config } from '../../config.js';
import type { Command } from '../../types/command.js';
import { PHO_COLORS, createPhoEmbed } from '../../utils/embeds.js';
import { logger } from '../../utils/logger.js';
import { callRpc } from '../../utils/supabaseRpc.js';

interface UnlinkResult {
  ok: boolean;
  account_id: string | null;
  error: string | null;
}

interface GitHubRelease {
  tag_name: string;
  name: string | null;
  html_url: string;
  published_at: string | null;
}

const DISCORD_ID_REGEX = /^(?:<@!?(\d{17,20})>|(\d{17,20}))$/;
const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function isAuthorizedAdmin(interaction: ChatInputCommandInteraction): boolean {
  if (interaction.memberPermissions?.has(PermissionFlagsBits.Administrator)) {
    return true;
  }

  const roles = interaction.member?.roles;
  if (!roles) {
    return false;
  }

  if (Array.isArray(roles)) {
    return roles.includes(config.ADMIN_ROLE_ID);
  }

  return (roles as GuildMemberRoleManager).cache.has(config.ADMIN_ROLE_ID);
}

function getInvocationTarget(interaction: ChatInputCommandInteraction, action: string): string {
  switch (action) {
    case 'lookup':
      return interaction.options.getString('target') ?? 'missing';
    case 'announce':
      return interaction.options.getChannel('channel')?.id ?? 'missing';
    case 'force-unlink':
      return interaction.options.getUser('user')?.id ?? 'missing';
    case 'check-release':
      return config.GITHUB_REPO;
    default:
      return 'unknown';
  }
}

async function handleLookup(interaction: ChatInputCommandInteraction): Promise<void> {
  const target = interaction.options.getString('target')?.trim();
  if (!target) {
    await interaction.editReply({
      embeds: [
        createPhoEmbed({
          title: 'Missing Target',
          description: 'Please provide `target` when using `action: Lookup`.',
          color: PHO_COLORS.warning,
        }),
      ],
    });
    return;
  }

  let account: { id: string; username: string; token_balance: number; created_at: string } | null =
    null;
  let link: { discord_user_id: string; notifications_enabled: boolean; linked_at: string } | null =
    null;

  const discordMatch = DISCORD_ID_REGEX.exec(target);
  const discordUserId = discordMatch?.[1] ?? discordMatch?.[2];
  if (discordUserId) {
    const linkRes = await pool.query<{
      account_id: string;
      discord_user_id: string;
      notifications_enabled: boolean;
      linked_at: string;
    }>(
      `SELECT account_id, discord_user_id, notifications_enabled, linked_at
       FROM discord_links
       WHERE discord_user_id = $1
       LIMIT 1`,
      [discordUserId],
    );
    const linkData = linkRes.rows[0];

    if (linkData) {
      link = linkData;
      const accountRes = await pool.query<{
        id: string;
        username: string;
        token_balance: number;
        created_at: string;
      }>(
        `SELECT id, username, token_balance, created_at
         FROM accounts
         WHERE id = $1
         LIMIT 1`,
        [linkData.account_id],
      );
      account = accountRes.rows[0] ?? null;
    }
  } else if (UUID_REGEX.test(target)) {
    const accountRes = await pool.query<{
      id: string;
      username: string;
      token_balance: number;
      created_at: string;
    }>(
      `SELECT id, username, token_balance, created_at
       FROM accounts
       WHERE id = $1
       LIMIT 1`,
      [target],
    );
    const accountData = accountRes.rows[0];

    if (accountData) {
      account = accountData;
      const linkRes = await pool.query<{
        discord_user_id: string;
        notifications_enabled: boolean;
        linked_at: string;
      }>(
        `SELECT discord_user_id, notifications_enabled, linked_at
         FROM discord_links
         WHERE account_id = $1
         LIMIT 1`,
        [accountData.id],
      );
      link = linkRes.rows[0] ?? null;
    }
  } else {
    const accountRes = await pool.query<{
      id: string;
      username: string;
      token_balance: number;
      created_at: string;
    }>(
      `SELECT id, username, token_balance, created_at
       FROM accounts
       WHERE username ILIKE $1
       LIMIT 1`,
      [target],
    );
    const accountData = accountRes.rows[0];

    if (accountData) {
      account = accountData;
      const linkRes = await pool.query<{
        discord_user_id: string;
        notifications_enabled: boolean;
        linked_at: string;
      }>(
        `SELECT discord_user_id, notifications_enabled, linked_at
         FROM discord_links
         WHERE account_id = $1
         LIMIT 1`,
        [accountData.id],
      );
      link = linkRes.rows[0] ?? null;
    }
  }

  if (!account) {
    const embed = createPhoEmbed({
      title: 'Account Not Found',
      description: `No account matched \`${target}\`.`,
      color: PHO_COLORS.warning,
    });
    await interaction.editReply({ embeds: [embed] });
    return;
  }

  const linkedDiscord = link
    ? `<@${link.discord_user_id}> (\`${link.discord_user_id}\`)`
    : 'Not linked';
  const accountStatus = link
    ? link.notifications_enabled
      ? 'Linked (Notifications On)'
      : 'Linked (Notifications Off)'
    : 'Unlinked';

  const embed = createPhoEmbed({
    title: `Account Lookup: ${account.username}`,
    color: PHO_COLORS.info,
  }).addFields(
    { name: 'Linked Discord ID', value: linkedDiscord, inline: true },
    { name: 'Account ID', value: `\`${account.id}\``, inline: true },
    {
      name: 'Token Balance',
      value: account.token_balance.toLocaleString('en-US'),
      inline: true,
    },
    { name: 'Account Status', value: accountStatus, inline: true },
  );

  await interaction.editReply({ embeds: [embed] });
}

async function handleAnnounce(interaction: ChatInputCommandInteraction): Promise<void> {
  const channel = interaction.options.getChannel('channel');
  const title = interaction.options.getString('title');
  const message = interaction.options.getString('message');

  if (!channel || !title || !message) {
    await interaction.editReply({
      embeds: [
        createPhoEmbed({
          title: 'Missing Announcement Fields',
          description:
            'Please provide `channel`, `title`, and `message` when using `action: Announce`.',
          color: PHO_COLORS.warning,
        }),
      ],
    });
    return;
  }

  if (!('send' in channel) || typeof channel.send !== 'function') {
    const embed = createPhoEmbed({
      title: 'Invalid Channel',
      description: 'The selected channel cannot receive bot messages.',
      color: PHO_COLORS.error,
    });
    await interaction.editReply({ embeds: [embed] });
    return;
  }

  const announcementEmbed = createPhoEmbed({
    title,
    description: message,
    color: PHO_COLORS.primary,
  });

  await channel.send({ embeds: [announcementEmbed] });

  const confirmEmbed = createPhoEmbed({
    title: 'Announcement Sent',
    description: `Posted announcement to <#${channel.id}>.`,
    color: PHO_COLORS.success,
  });
  await interaction.editReply({ embeds: [confirmEmbed] });
}

async function handleForceUnlink(interaction: ChatInputCommandInteraction): Promise<void> {
  const targetUser = interaction.options.getUser('user');
  if (!targetUser) {
    await interaction.editReply({
      embeds: [
        createPhoEmbed({
          title: 'Missing User',
          description: 'Please provide `user` when using `action: Force Unlink`.',
          color: PHO_COLORS.warning,
        }),
      ],
    });
    return;
  }

  const result = await callRpc<UnlinkResult>('bot_unlink_discord', {
    p_discord_user_id: targetUser.id,
  });

  if (!result.ok || !result.account_id) {
    const embed = createPhoEmbed({
      title: 'Not Linked',
      description: `<@${targetUser.id}> (\`${targetUser.id}\`) is not currently linked to any game account.`,
      color: PHO_COLORS.warning,
    });
    await interaction.editReply({ embeds: [embed] });
    return;
  }

  await callRpc('revoke_badge', {
    p_account_id: result.account_id,
    p_badge_id: 'pho',
  });

  const embed = createPhoEmbed({
    title: 'Account Force-Unlinked',
    description: `Unlinked <@${targetUser.id}> (\`${targetUser.id}\`) from account \`${result.account_id}\` and removed the **Pho** Discord badge.`,
    color: PHO_COLORS.info,
  });
  await interaction.editReply({ embeds: [embed] });
}

async function handleCheckRelease(interaction: ChatInputCommandInteraction): Promise<void> {
  const url = `https://api.github.com/repos/${config.GITHUB_REPO}/releases/latest`;
  const response = await fetch(url, {
    headers: {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'WorldOfPho-bot',
    },
  });

  if (response.status === 404) {
    const embed = createPhoEmbed({
      title: 'No Releases Found',
      description: `No published releases were found for \`${config.GITHUB_REPO}\`.`,
      color: PHO_COLORS.warning,
    });
    await interaction.editReply({ embeds: [embed] });
    return;
  }

  if (!response.ok) {
    const embed = createPhoEmbed({
      title: 'Release Check Failed',
      description: `GitHub API returned status ${response.status} for \`${config.GITHUB_REPO}\`.`,
      color: PHO_COLORS.error,
    });
    await interaction.editReply({ embeds: [embed] });
    return;
  }

  const release = (await response.json()) as GitHubRelease;
  const embed = createPhoEmbed({
    title: `Latest Release: ${release.name || release.tag_name}`,
    description: `[View on GitHub](${release.html_url})`,
    color: PHO_COLORS.success,
  }).addFields(
    { name: 'Repository', value: `\`${config.GITHUB_REPO}\``, inline: true },
    { name: 'Tag', value: `\`${release.tag_name}\``, inline: true },
    {
      name: 'Published',
      value: release.published_at ?? 'Unknown',
      inline: true,
    },
  );

  await interaction.editReply({ embeds: [embed] });
}

export const command: Command = {
  data: new SlashCommandBuilder()
    .setName('admin')
    .setDescription('Admin tools: look up players, post announcements, force-unlink, or check releases.')
    .addStringOption((option) =>
      option
        .setName('action')
        .setDescription('Choose an admin action')
        .setRequired(true)
        .addChoices(
          { name: 'Lookup — View linked player & balance', value: 'lookup' },
          { name: 'Announce — Post a bot announcement', value: 'announce' },
          { name: 'Force Unlink — Unlink a Discord user', value: 'force-unlink' },
          { name: 'Check Release — Fetch latest GitHub release', value: 'check-release' },
        ),
    )
    .addStringOption((option) =>
      option
        .setName('target')
        .setDescription('[Lookup] Discord user/ID, account UUID, or in-game username')
        .setRequired(false),
    )
    .addChannelOption((option) =>
      option
        .setName('channel')
        .setDescription('[Announce] Target text or announcement channel')
        .addChannelTypes(ChannelType.GuildText, ChannelType.GuildAnnouncement)
        .setRequired(false),
    )
    .addStringOption((option) =>
      option.setName('title').setDescription('[Announce] Embed title').setRequired(false),
    )
    .addStringOption((option) =>
      option.setName('message').setDescription('[Announce] Embed body text').setRequired(false),
    )
    .addUserOption((option) =>
      option.setName('user').setDescription('[Force Unlink] Discord user to unlink').setRequired(false),
    ),

  async execute(interaction) {
    const action = interaction.options.getString('action', true);
    const target = getInvocationTarget(interaction, action);
    const timestamp = new Date().toISOString();

    logger.info(
      `/admin ${action} invoked by moderator=${interaction.user.id} target=${target} timestamp=${timestamp}`,
    );

    if (!isAuthorizedAdmin(interaction)) {
      const embed = createPhoEmbed({
        title: 'Unauthorized',
        description: 'You do not have permission to use `/admin` commands.',
        color: PHO_COLORS.error,
      });
      await interaction.reply({ embeds: [embed], flags: MessageFlags.Ephemeral });
      return;
    }

    await interaction.deferReply({ flags: MessageFlags.Ephemeral });

    switch (action) {
      case 'lookup':
        await handleLookup(interaction);
        break;
      case 'announce':
        await handleAnnounce(interaction);
        break;
      case 'force-unlink':
        await handleForceUnlink(interaction);
        break;
      case 'check-release':
        await handleCheckRelease(interaction);
        break;
      default: {
        const embed = createPhoEmbed({
          title: 'Unknown Action',
          description: `Unsupported action: \`${action}\`.`,
          color: PHO_COLORS.error,
        });
        await interaction.editReply({ embeds: [embed] });
      }
    }
  },
};
