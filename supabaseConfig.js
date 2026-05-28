import { createClient } from "https://esm.sh/@supabase/supabase-js@2.43.4";

const SUPABASE_URL = "https://iutxadfggohfziqrsqwa.supabase.co";
const SUPABASE_ANON_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Iml1dHhhZGZnZ29oZnppcXJzcXdhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc4MTU1OTksImV4cCI6MjA5MzM5MTU5OX0.oMgD52zzQ01un4Xq1iWtWv2LoPixo_9wah6vihiysIw";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
