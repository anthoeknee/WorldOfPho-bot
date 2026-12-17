import { MessageFlags, SlashCommandBuilder } from 'discord.js';
import type { Command } from '../../types/command.js';
import { PHO_COLORS, createPhoEmbed } from '../../utils/embeds.js';
import { callRpc } from '../../utils/supabaseRpc.js';

interface RedeemResult {
  ok: boolean;
  account_id: string | null;
  username: string | null;
  error: string | null;
}

const ERROR_MESSAGES: Record<string, string> = {
  invalid_code: 'That code format is invalid. Please enter the 8-character hex code from the game.',
  code_not_found: 'No matching link code was found. Double-check the code and try again.',
  code_already_used: 'This link code has already been used. Generate a new one in-game.',
  code_expired: 'This link code has expired (codes are valid for 10 minutes). Generate a new one in-game.',
};

export const command: Command = {
  data: new SlashCommandBuilder()
    .setName('link')
    .setDescription('Link your Discord account to your The World of Pho account.')
    .addStringOption((option) =>
      option
        .setName('code')
        .setDescription('The 8-character link code generated in-game')
        .setRequired(true)
        .setMinLength(8)
        .setMaxLength(8),
    ),

  async execute(interaction) {
    await interaction.deferReply({ flags: MessageFlags.Ephemeral });
    const code = interaction.options.getString('code', true);

    const result = await callRpc<RedeemResult>('bot_redeem_link_code', {
      p_code: code,
      p_discord_user_id: interaction.user.id,
    });

    if (!result.ok || !result.account_id) {
      const errorText =
        (result.error && ERROR_MESSAGES[result.error]) ??
        'Could not link your account. Please generate a fresh code in-game and try again.';

      const embed = createPhoEmbed({
        title: 'Link Failed',
        description: errorText,
        color: PHO_COLORS.error,
      });
      await interaction.editReply({ embeds: [embed] });
      return;
    }

    await callRpc('grant_badge', {
      p_account_id: result.account_id,
      p_badge_id: 'pho',
    });

    const embed = createPhoEmbed({
      title: 'Account Linked!',
      description:
        `Your Discord account is now linked to **${result.username ?? 'your account'}**.\n` +
        'You have been granted the **Pho** Discord badge in-game!',
      color: PHO_COLORS.success,
    });

    await interaction.editReply({ embeds: [embed] });
  },
};
