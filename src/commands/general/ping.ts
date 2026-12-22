import { SlashCommandBuilder } from 'discord.js';
import { pool } from '../../clients/db.js';
import type { Command } from '../../types/command.js';
import { createPhoEmbed } from '../../utils/embeds.js';

async function checkDatabaseHealth(): Promise<{ ok: boolean; latencyMs: number }> {
  const startedAt = Date.now();
  try {
    await pool.query('SELECT 1');
    return {
      ok: true,
      latencyMs: Date.now() - startedAt,
    };
  } catch {
    return {
      ok: false,
      latencyMs: Date.now() - startedAt,
    };
  }
}

export const command: Command = {
  data: new SlashCommandBuilder()
    .setName('ping')
    .setDescription('Check bot WebSocket latency, response time, and backend status.'),

  async execute(interaction) {
    const sentAt = Date.now();
    await interaction.deferReply();

    const backend = await checkDatabaseHealth();
    const roundtripMs = Date.now() - sentAt;
    const wsPing = interaction.client.ws.ping;

    const embed = createPhoEmbed({ title: 'Pong!' }).addFields(
      {
        name: 'Discord',
        value: `**Response:** ${roundtripMs}ms\n**WebSocket:** ${wsPing >= 0 ? `${wsPing}ms` : 'N/A'}`,
        inline: true,
      },
      {
        name: 'Database (PostgreSQL)',
        value: backend.ok
          ? `**Status:** Online\n**Latency:** ${backend.latencyMs}ms`
          : `**Status:** Unreachable\n**Latency:** ${backend.latencyMs}ms`,
        inline: true,
      },
    );

    await interaction.editReply({ embeds: [embed] });
  },
};
