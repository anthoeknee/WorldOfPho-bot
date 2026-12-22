import { Client as PgClient } from 'pg';
import { pool } from '../clients/db.js';
import type { PhoClient } from '../clients/discord.js';
import { config } from '../config.js';
import { PHO_COLORS, createPhoEmbed } from '../utils/embeds.js';
import { logger } from '../utils/logger.js';

interface MarketplaceListingRow {
  id?: string;
  seller_account_id?: string;
  seller_id?: string;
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
  row: MarketplaceListingRow,
): Promise<void> {
  const sellerAccountId = row.seller_account_id ?? row.seller_id;
  if (row.status && row.status !== 'sold') return;
  if (!sellerAccountId) return;

  let link: { discord_user_id: string; notifications_enabled: boolean } | undefined;
  try {
    const res = await pool.query<{ discord_user_id: string; notifications_enabled: boolean }>(
      `SELECT discord_user_id, notifications_enabled
       FROM discord_links
       WHERE account_id = $1
       LIMIT 1`,
      [sellerAccountId],
    );
    link = res.rows[0];
  } catch (error) {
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
  row: GuildEventRow,
): Promise<void> {
  const gameGuildId = row.guild_id ?? 'default';
  logger.info(`Received guild_events notification for guild_id=${gameGuildId} (${row.title ?? 'untitled'})`);

  let channels: { discord_channel_id: string }[] = [];
  try {
    const res = await pool.query<{ discord_channel_id: string }>(
      `SELECT discord_channel_id
       FROM discord_guild_channels
       WHERE game_guild_id = ANY($1::text[])`,
      [[gameGuildId, 'default']],
    );
    channels = res.rows;
  } catch (error) {
    logger.error('Failed to look up discord_guild_channels:', error);
  }

  const targetChannelIds = new Set<string>(
    channels.map((c) => c.discord_channel_id),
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
  let listenerClient: PgClient | null = null;
  let reconnectTimer: NodeJS.Timeout | null = null;
  let stopped = false;

  const disconnect = async (): Promise<void> => {
    if (!listenerClient) return;
    const old = listenerClient;
    listenerClient = null;
    old.removeAllListeners();
    try {
      await old.end();
    } catch {
      // Ignore errors while closing a potentially dead connection
    }
  };

  const scheduleReconnect = (): void => {
    if (stopped || reconnectTimer) return;
    reconnectTimer = setTimeout(() => {
      reconnectTimer = null;
      void disconnect().then(() => {
        if (!stopped) {
          logger.info('Reconnecting to PostgreSQL LISTEN channels...');
          void connect();
        }
      });
    }, RECONNECT_DELAY_MS);
  };

  const connect = async (): Promise<void> => {
    if (stopped) return;

    const pgClient = new PgClient({
      connectionString: config.DATABASE_URL,
    });
    listenerClient = pgClient;

    pgClient.on('notification', (msg) => {
      if (!msg.payload) return;
      let parsed: unknown;
      try {
        parsed = JSON.parse(msg.payload);
      } catch (err) {
        logger.warn(`Invalid JSON payload on channel ${msg.channel}:`, err);
        return;
      }

      if (msg.channel === 'guild_events_channel') {
        void handleGuildEvent(client, parsed as GuildEventRow);
      } else if (msg.channel === 'marketplace_sales_channel') {
        void handleMarketplaceSale(client, parsed as MarketplaceListingRow);
      }
    });

    pgClient.on('error', (err) => {
      logger.error('PostgreSQL LISTEN client error:', err);
      scheduleReconnect();
    });

    pgClient.on('end', () => {
      if (!stopped) {
        logger.warn('PostgreSQL LISTEN connection closed unexpectedly.');
        scheduleReconnect();
      }
    });

    try {
      await pgClient.connect();
      await pgClient.query('LISTEN guild_events_channel');
      await pgClient.query('LISTEN marketplace_sales_channel');
      logger.info('PostgreSQL LISTEN subscribed (guild_events_channel, marketplace_sales_channel).');
    } catch (err) {
      logger.error('Failed to connect PostgreSQL LISTEN client:', err);
      await disconnect();
      scheduleReconnect();
    }
  };

  void connect();

  return async () => {
    stopped = true;
    if (reconnectTimer) {
      clearTimeout(reconnectTimer);
      reconnectTimer = null;
    }
    await disconnect();
    logger.info('PostgreSQL LISTEN unsubscribed.');
  };
}
