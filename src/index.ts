import { Events } from 'discord.js';
import { createDiscordClient } from './clients/discord.js';
import { config } from './config.js';
import { registerInteractionListener } from './listeners/interactionCreate.js';
import { startSupabaseRealtime } from './listeners/supabaseRealtime.js';
import { loadCommands } from './utils/loadCommands.js';
import { logger } from './utils/logger.js';

async function main(): Promise<void> {
  const client = createDiscordClient();
  const commands = await loadCommands();

  for (const command of commands) {
    client.commands.set(command.data.name, command);
  }
  logger.info(`Loaded ${client.commands.size} command(s).`);

  registerInteractionListener(client);

  let stopRealtime: (() => Promise<void>) | null = null;

  client.once(Events.ClientReady, (readyClient) => {
    logger.info(`Logged in as ${readyClient.user.tag}`);
    stopRealtime = startSupabaseRealtime(client);
  });

  const shutdown = async (signal: string): Promise<void> => {
    logger.info(`Received ${signal}, shutting down...`);
    if (stopRealtime) {
      await stopRealtime();
    }
    client.destroy();
    process.exit(0);
  };

  process.once('SIGINT', () => void shutdown('SIGINT'));
  process.once('SIGTERM', () => void shutdown('SIGTERM'));

  await client.login(config.DISCORD_TOKEN);
}

main().catch((error) => {
  logger.error('Fatal error starting bot:', error);
  process.exit(1);
});
