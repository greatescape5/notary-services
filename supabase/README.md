# Supabase setup

The site runs fine **without** Supabase (the lead form just can't save yet).
When you're ready to turn on the database and start capturing leads:

1. Create a free project at [supabase.com](https://supabase.com).
2. In your project, open **SQL Editor → New query**, paste all of
   [`schema.sql`](schema.sql), and click **Run**. This creates the tables and
   security rules.
3. Copy your keys (NEW key system, not the legacy anon JWT):
   - **Project URL** — Settings → Data API → Project URL
   - **Publishable key** — Settings → API Keys → Publishable key (`sb_publishable_…`)
4. Add them as environment variables (locally in `.env.local`, and in
   **Vercel → Settings → Environment Variables**), then redeploy:
   ```
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_xxx
   ```
5. To send email alerts on each lead, add your Resend variables too:
   ```
   RESEND_API_KEY=re_xxx
   LEAD_TO_EMAIL=malea@spokanenotaryservices.com
   LEAD_FROM_EMAIL=ML Notary <malea@spokanenotaryservices.com>
   ```

That's it — once those are set and you redeploy, the "Request a notary" form
saves to the `notary_leads` table and emails you. You can view submissions in
**Supabase → Table Editor → notary_leads**.

> **Shared project:** this site reuses a Supabase project that also holds another
> app's data, so every table here is prefixed with `notary_` (`notary_leads`,
> `notary_service_areas`, etc.) to avoid any collision with the other database.

> The **publishable** key is safe to expose publicly: Row Level Security lets
> visitors submit the form but never read stored data. Never expose the Supabase
> **secret** key (`sb_secret_…`) — this app doesn't need it.
