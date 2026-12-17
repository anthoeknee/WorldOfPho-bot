import { EmbedBuilder, type ColorResolvable } from 'discord.js';

export const PHO_COLORS = {
  primary: 0xd4a017, // Warm gold
  success: 0x3ba55d,
  warning: 0xfaa61a,
  error: 0xed4245,
  info: 0x5865f2,
} as const;

export interface PhoEmbedOptions {
  title?: string;
  description?: string;
  color?: ColorResolvable;
}

export function createPhoEmbed(options: PhoEmbedOptions = {}): EmbedBuilder {
  const embed = new EmbedBuilder()
    .setColor(options.color ?? PHO_COLORS.primary)
    .setFooter({ text: 'The World of Pho' })
    .setTimestamp();

  if (options.title) {
    embed.setTitle(options.title);
  }

  if (options.description) {
    embed.setDescription(options.description);
  }

  return embed;
}
