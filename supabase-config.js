/* Public browser configuration only. Keep all secret/service keys out of this file. */
window.CHOP_SUPABASE_CONFIG = {
  url: "https://llmobojviruwjhcwlzvy.supabase.co",
  publishableKey: "sb_publishable_DovPezhGLuHTu58DBstsPQ_2ufYjVT1"
};
if (window.supabase && window.CHOP_SUPABASE_CONFIG) {
  window.chopSupabase = window.supabase.createClient(
    window.CHOP_SUPABASE_CONFIG.url,
    window.CHOP_SUPABASE_CONFIG.publishableKey,
    { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } }
  );
}
