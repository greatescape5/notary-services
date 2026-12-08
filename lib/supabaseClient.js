import { createClient } from '@supabase/supabase-js';

// Uses the NEW Supabase API key system (not the legacy anon JWT):
//   NEXT_PUBLIC_SUPABASE_URL             = Project URL (https://xxxx.supabase.co)
//   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY = publishable key (starts with sb_publishable_)
// The publishable key is safe to expose in the browser — data is protected by
// Row Level Security. Never put the Supabase SECRET key in a NEXT_PUBLIC_ var.
//
// (The legacy NEXT_PUBLIC_SUPABASE_ANON_KEY is still read as a fallback so the
// site keeps working if only that is set, but prefer the publishable key.)
//
// For a local build test, dummy values are fine:
//   NEXT_PUBLIC_SUPABASE_URL=https://dummy.supabase.co \
//   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=dummy npx next build
const url = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://dummy.supabase.co';
const key =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  'dummy';

export const supabase = createClient(url, key);
