import { MessageFlags, type ChatInputCommandInteraction } from 'discord.js';
import { callRpc } from './supabaseRpc.js';

export interface LinkedAccount {
  linked: true;
  account_id: string;
  username: string;
  token_balance: number;
  notifications_enabled: boolean;
  linked_at: string;
}

interface LinkedAccountRpcResponse {
  linked: boolean;
  account_id: string | null;
  username: string | null;
  token_balance: number | null;
  notifications_enabled: boolean | null;
  linked_at: string | null;
}

export async function requireLink(
  interaction: ChatInputCommandInteraction,
): Promise<LinkedAccount | null> {
  const result = await callRpc<LinkedAccountRpcResponse>('bot_get_linked_account', {
    p_discord_user_id: interaction.user.id,
  });

  if (!result.linked || !result.account_id || !result.username) {
    const message =
      'Your Discord account is not linked to **The World of Pho** yet.\n' +
      'Generate a link code in-game (Settings → Link Discord) and run `/link code:YOUR_CODE`.';

    if (interaction.replied || interaction.deferred) {
      await interaction.followUp({ content: message, flags: MessageFlags.Ephemeral });
    } else {
      await interaction.reply({ content: message, flags: MessageFlags.Ephemeral });
    }
    return null;
  }

  return {
    linked: true,
    account_id: result.account_id,
    username: result.username,
    token_balance: result.token_balance ?? 0,
    notifications_enabled: result.notifications_enabled ?? true,
    linked_at: result.linked_at ?? '',
  };
}
