-- ===========================================================================
-- ML Notary Services — Supabase schema
--
-- NOTE: this project shares a Supabase project with another app, so every
-- table is prefixed with "notary_" to avoid collisions. The app code
-- (app/api/lead/route.js and lib/data.js) references these prefixed names.
--
-- HOW TO USE:
--   1. Open your Supabase project → SQL Editor → New query
--   2. Paste this whole file → Run
--   3. Project Settings → API: copy the Project URL and the anon public key
--   4. Put them in the site's environment variables (Vercel → Settings → Env):
--        NEXT_PUBLIC_SUPABASE_URL      = your project URL
--        NEXT_PUBLIC_SUPABASE_ANON_KEY = your anon public key
--      then redeploy. The lead form will start saving.
--
-- Every table has Row Level Security (RLS) ON, so the public anon key is safe
-- to expose: visitors can submit the form but can't read anyone's data.
-- ===========================================================================


-- ---------------------------------------------------------------------------
-- notary_leads — the "Request a notary" form writes here.
-- Public (anon) may INSERT only. Only signed-in (authenticated) users can read.
-- ---------------------------------------------------------------------------
create table if not exists public.notary_leads (
  id             uuid primary key default gen_random_uuid(),
  created_at     timestamptz default now(),
  name           text not null,
  email          text not null,
  phone          text,
  service           text,
  location          text,
  preferred_time    text,   -- e.g. "2026-10-02 · Morning"
  preferred_contact text,   -- Email / Phone call / Text message
  message           text
);

-- If the table already existed from an earlier run, add the newer column:
alter table public.notary_leads add column if not exists preferred_contact text;

alter table public.notary_leads enable row level security;

create policy "anon can insert notary leads" on public.notary_leads
  for insert to anon with check (true);

create policy "authed can read notary leads" on public.notary_leads
  for select to authenticated using (true);


-- ---------------------------------------------------------------------------
-- notary_service_areas — OPTIONAL. Only needed if you later move the town
-- content out of lib/serviceAreas.js and into the database. Public read.
-- ---------------------------------------------------------------------------
create table if not exists public.notary_service_areas (
  id           uuid primary key default gen_random_uuid(),
  slug         text unique not null,
  name         text not null,
  county       text,
  region_label text,
  intro        text,
  landmarks    text[],
  published    boolean default true,
  sort_order   int default 0
);

alter table public.notary_service_areas enable row level security;

create policy "public read notary areas" on public.notary_service_areas
  for select to anon using (published = true);


-- ---------------------------------------------------------------------------
-- notary_services / notary_testimonials / notary_settings — OPTIONAL.
-- Public read. These match the helpers already in lib/data.js.
-- ---------------------------------------------------------------------------
create table if not exists public.notary_services (
  id uuid primary key default gen_random_uuid(),
  title text,
  blurb text,
  slug text,
  sort_order int default 0
);

create table if not exists public.notary_testimonials (
  id uuid primary key default gen_random_uuid(),
  quote text,
  author text,
  location text,
  sort_order int default 0
);

create table if not exists public.notary_settings (
  key   text primary key,
  value text
);

alter table public.notary_services     enable row level security;
alter table public.notary_testimonials enable row level security;
alter table public.notary_settings     enable row level security;

create policy "public read notary services"     on public.notary_services     for select to anon using (true);
create policy "public read notary testimonials" on public.notary_testimonials for select to anon using (true);
create policy "public read notary settings"     on public.notary_settings     for select to anon using (true);
