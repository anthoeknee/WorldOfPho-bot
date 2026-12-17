import 'dotenv/config';
import { z } from 'zod';

const envSchema = z.object({
  DISCORD_TOKEN: z.string().min(1, 'DISCORD_TOKEN is required'),
  DISCORD_CLIENT_ID: z.string().min(1, 'DISCORD_CLIENT_ID is required'),
  DISCORD_GUILD_ID: z.string().min(1).optional(),
  SUPABASE_URL: z.string().url('SUPABASE_URL must be a valid URL'),
  SUPABASE_SERVICE_ROLE_KEY: z.string().min(1, 'SUPABASE_SERVICE_ROLE_KEY is required'),
  GITHUB_REPO: z
    .string()
    .regex(/^[^/]+\/[^/]+$/, 'GITHUB_REPO must be in "owner/repo" format')
    .default('DemandingSloth/The_World_of_Pho'),
  ANNOUNCEMENTS_CHANNEL_ID: z.string().min(1, 'ANNOUNCEMENTS_CHANNEL_ID is required'),
  ADMIN_ROLE_ID: z.string().min(1, 'ADMIN_ROLE_ID is required'),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  const issues = parsed.error.issues
    .map((issue) => `  - ${issue.path.join('.') || 'env'}: ${issue.message}`)
    .join('\n');

  console.error(`Invalid environment configuration:\n${issues}`);
  process.exit(1);
}

export const config = parsed.data;
export type Config = z.infer<typeof envSchema>;
