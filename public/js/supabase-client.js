const SUPABASE_URL = "https://exudjmbbaaqdturrztwd.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_eq2gHhB3ehrEmqX5edrIvA_qOjGS8nL";

window.supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);
