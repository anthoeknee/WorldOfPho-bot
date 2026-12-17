import { Client, Collection, GatewayIntentBits, Partials } from 'discord.js';
import type { Command } from '../types/command.js';

export class PhoClient extends Client {
  public readonly commands = new Collection<string, Command>();

  constructor() {
    super({
      intents: [GatewayIntentBits.Guilds, GatewayIntentBits.DirectMessages],
      partials: [Partials.Channel],
    });
  }
}

export function createDiscordClient(): PhoClient {
  return new PhoClient();
}
