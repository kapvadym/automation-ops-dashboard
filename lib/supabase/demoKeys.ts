import { supabase } from "./client";
import { createServiceRoleClient } from "./serviceRole";

// keys_api_keys is RLS-scoped to auth.uid(). The overview routes
// (/api/status, /api/activity) have no session, so an anon-key read of it
// always comes back empty even though /keys lists the demo account's keys.
// Read it the way /api/keys does: service-role client, filtered to
// DEMO_USER_ID. Without that config, fall back to the anon client so the
// query still works as a connectivity check (it just sees no rows).
export function selectDemoKeys(columns: string, options?: { count?: "exact"; head?: boolean }) {
  const demoUserId = process.env.DEMO_USER_ID;
  if (demoUserId) {
    try {
      return createServiceRoleClient()
        .from("keys_api_keys")
        .select(columns, options)
        .eq("user_id", demoUserId);
    } catch {
      // service-role key not configured: fall back below
    }
  }
  return supabase.from("keys_api_keys").select(columns, options);
}
