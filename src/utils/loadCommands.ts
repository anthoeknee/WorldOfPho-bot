import { readdir } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import type { Command } from '../types/command.js';
import { logger } from './logger.js';

const __dirname = dirname(fileURLToPath(import.meta.url));

function isCommand(value: unknown): value is Command {
  if (typeof value !== 'object' || value === null) return false;
  const candidate = value as Partial<Command>;
  return typeof candidate.execute === 'function' && candidate.data !== undefined;
}

async function collectCommandFiles(dir: string): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true });
  const files: string[] = [];

  for (const entry of entries) {
    const fullPath = join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await collectCommandFiles(fullPath)));
    } else if (
      (entry.name.endsWith('.ts') || entry.name.endsWith('.js')) &&
      !entry.name.endsWith('.d.ts')
    ) {
      files.push(fullPath);
    }
  }

  return files;
}

export async function loadCommands(): Promise<Command[]> {
  const commandsDir = resolve(__dirname, '../commands');
  const files = await collectCommandFiles(commandsDir);
  const commands: Command[] = [];

  for (const file of files) {
    const moduleUrl = pathToFileURL(file).href;
    const mod = (await import(moduleUrl)) as { default?: unknown; command?: unknown };
    const candidate = mod.default ?? mod.command;

    if (!isCommand(candidate)) {
      logger.warn(`Skipping ${file}: does not export a valid Command`);
      continue;
    }

    commands.push(candidate);
  }

  return commands;
}
