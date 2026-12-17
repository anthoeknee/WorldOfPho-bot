import { REST, Routes } from 'discord.js';
import { config } from './config.js';
import { loadCommands } from './utils/loadCommands.js';
import { logger } from './utils/logger.js';

async function deployCommands(): Promise<void> {
  const commands = await loadCommands();
  const body = commands.map((cmd) => cmd.data.toJSON());

  const rest = new REST({ version: '10' }).setToken(config.DISCORD_TOKEN);

  if (config.DISCORD_GUILD_ID) {
    logger.info(`Deploying ${body.length} guild command(s) to guild ${config.DISCORD_GUILD_ID}...`);
    await rest.put(
      Routes.applicationGuildCommands(config.DISCORD_CLIENT_ID, config.DISCORD_GUILD_ID),
      { body },
    );
    logger.info('Successfully deployed guild commands.');
  } else {
    logger.info(`Deploying ${body.length} global command(s)...`);
    await rest.put(Routes.applicationCommands(config.DISCORD_CLIENT_ID), { body });
    logger.info('Successfully deployed global commands.');
  }
}

deployCommands().catch((error) => {
  logger.error('Failed to deploy commands:', error);
  process.exit(1);
});
