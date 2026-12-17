import { MessageFlags, SlashCommandBuilder } from 'discord.js';
import type { Command } from '../../types/command.js';
import { PHO_COLORS, createPhoEmbed } from '../../utils/embeds.js';
import { callRpc } from '../../utils/supabaseRpc.js';

interface LinkedAccountRpcResponse {
  linked: boolean;
  account_id: string | null;
  username: string | null;
}

interface ProfileData {
  account_id: string;
  username: string;
  level: number | null;
  lifetime_xp: number | null;
  net_worth: number | null;
  tokens: number | null;
  badges: string[] | null;
  last_active: string;
}

interface GetProfileResponse {
  profile?: ProfileData;
  error?: string;
}

function formatNumber(value: number | null): string {
  return value !== null ? value.toLocaleString('en-US') : 'Hidden';
}

export const command: Command = {
  data: new SlashCommandBuilder()
    .setName('profile')
    .setDescription('View a linked player profile from The World of Pho.')
    .addUserOption((option) =>
      option
        .setName('user')
        .setDescription('Discord user to look up (defaults to you)')
        .setRequired(false),
    ),

  async execute(interaction) {
    const targetUser = interaction.options.getUser('user') ?? interaction.user;
    const isSelf = targetUser.id === interaction.user.id;

    await interaction.deferReply();

    const linked = await callRpc<LinkedAccountRpcResponse>('bot_get_linked_account', {
      p_discord_user_id: targetUser.id,
    });

    if (!linked.linked || !linked.account_id) {
      await interaction.deleteReply().catch(() => undefined);
      await interaction.followUp({
        content: isSelf
          ? 'Your Discord account is not linked yet. Generate a code in-game and run `/link code:YOUR_CODE`.'
          : `${targetUser.username} has not linked their Discord account to **The World of Pho**.`,
        flags: MessageFlags.Ephemeral,
      });
      return;
    }

    const res = await callRpc<GetProfileResponse>('get_profile', {
      p_account_id: linked.account_id,
    });

    if (res.error || !res.profile) {
      const embed = createPhoEmbed({
        title: linked.username ?? targetUser.username,
        description: 'This player has not published a public profile from the game yet.',
        color: PHO_COLORS.warning,
      });
      await interaction.editReply({ embeds: [embed] });
      return;
    }

    const p = res.profile;
    const badgesText =
      p.badges === null
        ? 'Hidden'
        : p.badges.length > 0
          ? p.badges.map((b) => `\`${b}\``).join(', ')
          : 'None';

    const embed = createPhoEmbed({
      title: `${p.username}'s Profile`,
    })
      .setThumbnail(targetUser.displayAvatarURL())
      .addFields(
        { name: 'Level', value: formatNumber(p.level), inline: true },
        { name: 'Lifetime XP', value: formatNumber(p.lifetime_xp), inline: true },
        { name: 'Net Worth', value: formatNumber(p.net_worth), inline: true },
        { name: 'Tokens', value: formatNumber(p.tokens), inline: true },
        { name: 'Badges', value: badgesText, inline: true },
      );

    await interaction.editReply({ embeds: [embed] });
  },
};
