import { Events, MessageFlags, type Interaction } from 'discord.js';
import type { PhoClient } from '../clients/discord.js';
import { logger } from '../utils/logger.js';

async function sendEphemeralError(interaction: Interaction, message: string): Promise<void> {
  if (!interaction.isRepliable()) return;

  try {
    if (interaction.replied || interaction.deferred) {
      await interaction.followUp({ content: message, flags: MessageFlags.Ephemeral });
    } else {
      await interaction.reply({ content: message, flags: MessageFlags.Ephemeral });
    }
  } catch (replyError) {
    logger.error('Failed to send error response to interaction:', replyError);
  }
}

export function registerInteractionListener(client: PhoClient): void {
  client.on(Events.InteractionCreate, async (interaction) => {
    if (interaction.isChatInputCommand()) {
      const command = client.commands.get(interaction.commandName);
      if (!command) {
        logger.warn(`No command matching /${interaction.commandName} was found.`);
        await sendEphemeralError(interaction, 'This command is not currently available.');
        return;
      }

      try {
        await command.execute(interaction);
      } catch (error) {
        logger.error(`Error executing /${interaction.commandName}:`, error);
        await sendEphemeralError(
          interaction,
          'There was an error while executing this command. Please try again later.',
        );
      }
      return;
    }

    if (interaction.isAutocomplete()) {
      const command = client.commands.get(interaction.commandName);
      if (!command?.autocomplete) return;

      try {
        await command.autocomplete(interaction);
      } catch (error) {
        logger.error(`Error handling autocomplete for /${interaction.commandName}:`, error);
      }
      return;
    }

    if (interaction.isButton() || interaction.isAnySelectMenu()) {
      // Component interactions (buttons / select menus) will be routed here.
      logger.debug(`Unhandled component interaction: ${interaction.customId}`);
    }
  });
}
