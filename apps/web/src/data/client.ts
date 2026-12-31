import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { createPreviewStore } from "./preview-store";
import { createSupabaseStore } from "./supabase-store";
import type { Store } from "./types";

// Next.js only fills in these values when they are written out in full like this.
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

/** Null until a database is connected. The site then runs as a preview on sample data. */
export const supabase: SupabaseClient | null = url && key ? createClient(url, key, { auth: { flowType: "pkce" } }) : null;

export const isPreview = supabase === null;

export const store: Store = supabase ? createSupabaseStore(supabase) : createPreviewStore();
