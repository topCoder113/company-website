import { createClient } from "@supabase/supabase-js";

export const supabaseUrl =
  process.env.NEXT_PUBLIC_SUPABASE_URL ??
  "https://gzllstqjqvhamphiwnml.supabase.co";
const supabaseAnonKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ??
  "sb_publishable_6h7q9HIcaNgJL_lakPgZdg_nUVcL9It";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
