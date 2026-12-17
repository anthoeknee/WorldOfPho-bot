import type { RealtimeChannel, RealtimePostgresChangesPayload } from '@supabase/supabase-js';
import type { PhoClient } from '../clients/discord.js';
import { supabase } from '../clients/supabase.js';
import { config } from '../config.js';
import { PHO_COLORS, createPhoEmbed } from '../utils/embeds.js';
import { logger } from '../utils/logger.js';

interface MarketplaceListingRow {
  id?: string;
  seller_account_id?: string;
  item_name?: string;
  price?: number;
  status?: string;
}

interface GuildEventRow {
  id?: string;
  guild_id?: string;
  guild_name?: string;
  title?: string;
  description?: string;
  event_type?: string;
}

const RECONNECT_DELAY_MS = 5_000;

async function handleMarketplaceSale(
  client: PhoClient,
  payload: RealtimePostgresChangesPayload<MarketplaceListingRow>,
): Promise<void> {
  const row = payload.new as MarketplaceListingRow;
  const oldRow = payload.old as MarketplaceListingRow;

  if (row.status !== 'sold' || oldRow.status === 'sold') return;
  if (!row.seller_account_id) return;

  const { data: link, error } = await supabase
    .from('discord_links')
    .select('discord_user_id, notifications_enabled')
    .eq('account_id', row.seller_account_id)
    .maybeSingle();

  if (error) {
    logger.error('Failed to look up seller discord_links:', error);
    return;
  }

  if (!link || !link.notifications_enabled) return;

  const itemName = row.item_name ?? 'Item';
  const price = row.price ?? 0;

  const embed = createPhoEmbed({
    title: 'Marketplace Sale!',
    description: `Your **${itemName}** sold for **${price.toLocaleString('en-US')} tokens**!`,
    color: PHO_COLORS.success,
  });

  try {
    const user = await client.users.fetch(link.discord_user_id);
    await user.send({ embeds: [embed] });
  } catch (dmError) {
    logger.warn(`Could not DM user ${link.discord_user_id} (DMs may be closed):`, dmError);
  }
}

async function handleGuildEvent(
  client: PhoClient,
  payload: RealtimePostgresChangesPayload<GuildEventRow>,
): Promise<void> {
  const row = payload.new as GuildEventRow;
  const gameGuildId = row.guild_id ?? 'default';
  logger.info(`Received guild_events INSERT for guild_id=${gameGuildId} (${row.title ?? 'untitled'})`);

  const { data: channels, error } = await supabase
    .from('discord_guild_channels')
    .select('discord_channel_id')
    .in('game_guild_id', [gameGuildId, 'default']);

  if (error) {
    logger.error('Failed to look up discord_guild_channels:', error);
  }

  const targetChannelIds = new Set<string>(
    (channels ?? []).map((c) => c.discord_channel_id),
  );
  if (targetChannelIds.size === 0 && config.ANNOUNCEMENTS_CHANNEL_ID) {
    targetChannelIds.add(config.ANNOUNCEMENTS_CHANNEL_ID);
  }

  const embed = createPhoEmbed({
    title: row.title ?? `Guild Milestone: ${row.guild_name ?? 'Guild'}`,
    description: row.description ?? 'A major guild event has occurred!',
    color: PHO_COLORS.primary,
  });

  for (const channelId of targetChannelIds) {
    try {
      const channel = await client.channels.fetch(channelId);
      if (channel?.isTextBased() && 'send' in channel) {
        await channel.send({ embeds: [embed] });
      }
    } catch (sendError) {
      logger.warn(`Failed to post guild event to channel ${channelId}:`, sendError);
    }
  }
}

export function startSupabaseRealtime(client: PhoClient): () => Promise<void> {
  let marketplaceChannel: RealtimeChannel | null = null;
  let guildEventsChannel: RealtimeChannel | null = null;
  let reconnectTimer: NodeJS.Timeout | null = null;
  let stopped = false;

  const subscribe = (): void => {
    if (stopped) return;

    guildEventsChannel = supabase
      .channel('guild-events-realtime')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'guild_events' },
        (payload) => {
          void handleGuildEvent(client, payload as RealtimePostgresChangesPayload<GuildEventRow>);
        },
      )
      .subscribe((status, err) => {
        if (status === 'SUBSCRIBED') {
          logger.info('Supabase Realtime (guild_events) subscribed.');
        } else if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') {
          logger.error(`Supabase Realtime (guild_events) ${status}:`, err ?? 'unknown error');
          scheduleReconnect();
        } else if (status === 'CLOSED' && !stopped) {
          logger.warn('Supabase Realtime (guild_events) channel closed unexpectedly.');
          scheduleReconnect();
        }
      });

    marketplaceChannel = supabase
      .channel('marketplace-realtime')
      .on(
        'postgres_changes',
        { event: 'UPDATE', schema: 'public', table: 'marketplace_listings' },
        (payload) => {
          void handleMarketplaceSale(client, payload as RealtimePostgresChangesPayload<MarketplaceListingRow>);
        },
      )
      .subscribe((status, err) => {
        if (status === 'SUBSCRIBED') {
          logger.info('Supabase Realtime (marketplace_listings) subscribed.');
        } else if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') {
          logger.warn(`Supabase Realtime (marketplace_listings) ${status}:`, err ?? 'unknown error');
        }
      });
  };

  const scheduleReconnect = (): void => {
    if (stopped || reconnectTimer) return;
    reconnectTimer = setTimeout(() => {
      reconnectTimer = null;
      if (guildEventsChannel) {
        void supabase.removeChannel(guildEventsChannel);
        guildEventsChannel = null;
      }
      if (marketplaceChannel) {
        void supabase.removeChannel(marketplaceChannel);
        marketplaceChannel = null;
      }
      logger.info('Reconnecting to Supabase Realtime...');
      subscribe();
    }, RECONNECT_DELAY_MS);
  };

  subscribe();

  return async () => {
    stopped = true;
    if (reconnectTimer) {
      clearTimeout(reconnectTimer);
      reconnectTimer = null;
    }
    if (guildEventsChannel) {
      await supabase.removeChannel(guildEventsChannel);
      guildEventsChannel = null;
    }
    if (marketplaceChannel) {
      await supabase.removeChannel(marketplaceChannel);
      marketplaceChannel = null;
    }
    logger.info('Supabase Realtime unsubscribed.');
  };
}
