import { MessageFlags, SlashCommandBuilder } from 'discord.js';
import type { Command } from '../../types/command.js';
import { PHO_COLORS, createPhoEmbed } from '../../utils/embeds.js';
import { callRpc } from '../../utils/supabaseRpc.js';

interface UnlinkResult {
  ok: boolean;
  account_id: string | null;
  error: string | null;
}

export const command: Command = {
  data: new SlashCommandBuilder()
    .setName('unlink')
    .setDescription('Unlink your Discord account from The World of Pho.'),

  async execute(interaction) {
    await interaction.deferReply({ flags: MessageFlags.Ephemeral });

    const result = await callRpc<UnlinkResult>('bot_unlink_discord', {
      p_discord_user_id: interaction.user.id,
    });

    if (!result.ok || !result.account_id) {
      const embed = createPhoEmbed({
        title: 'Not Linked',
        description: 'Your Discord account is not currently linked to any game account.',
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
      title: 'Account Unlinked',
      description:
        'Your Discord account has been unlinked and the **Pho** Discord badge has been removed.',
      color: PHO_COLORS.info,
    });

    await interaction.editReply({ embeds: [embed] });
  },
};
