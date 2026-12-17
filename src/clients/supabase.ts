import { createClient } from '@supabase/supabase-js';
import { config } from '../config.js';
import type { Database } from '../types/supabase.js';

export const supabase = createClient<Database>(
  config.SUPABASE_URL,
  config.SUPABASE_SERVICE_ROLE_KEY,
  {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  },
);

supabase.realtime.setAuth(config.SUPABASE_SERVICE_ROLE_KEY);
