'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabaseClient';

function fmtDate(iso) {
  if (!iso) return '';
  try {
    return new Date(iso).toLocaleString('en-US', {
      month: 'short', day: 'numeric', year: 'numeric',
      hour: 'numeric', minute: '2-digit',
    });
  } catch {
    return iso;
  }
}

export default function AdminLeads() {
  const [session, setSession] = useState(undefined); // undefined = loading
  const [leads, setLeads] = useState(null);
  const [status, setStatus] = useState('');
  const [creds, setCreds] = useState({ email: '', password: '' });
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => sub.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!session) { setLeads(null); return; }
    (async () => {
      const { data, error } = await supabase
        .from('notary_leads')
        .select('*')
        .order('created_at', { ascending: false });
      if (error) setStatus(error.message);
      else setLeads(data || []);
    })();
  }, [session]);

  async function signIn(e) {
    e.preventDefault();
    setBusy(true); setStatus('');
    const { error } = await supabase.auth.signInWithPassword(creds);
    if (error) setStatus(error.message);
    setBusy(false);
  }

  async function signOut() {
    await supabase.auth.signOut();
    setLeads(null);
  }

  if (session === undefined) {
    return <p className="admin-muted">Loading…</p>;
  }

  // ---- Logged out: login form ----
  if (!session) {
    return (
      <div className="admin-login">
        <h1>Lead dashboard</h1>
        <p className="admin-muted">Sign in to view submissions.</p>
        <form onSubmit={signIn} className="leadform" style={{ marginTop: 18 }}>
          <div className="field">
            <label htmlFor="admin-email">Email</label>
            <input id="admin-email" type="email" autoComplete="username" required
              value={creds.email}
              onChange={(e) => setCreds({ ...creds, email: e.target.value })} />
          </div>
          <div className="field">
            <label htmlFor="admin-pass">Password</label>
            <input id="admin-pass" type="password" autoComplete="current-password" required
              value={creds.password}
              onChange={(e) => setCreds({ ...creds, password: e.target.value })} />
          </div>
          <button className="btn btn-gold" type="submit" disabled={busy}>
            {busy ? 'Signing in…' : 'Sign in'}
          </button>
          {status && <p className="form-note form-error" role="alert">{status}</p>}
        </form>
      </div>
    );
  }

  // ---- Logged in: leads ----
  return (
    <div className="admin">
      <div className="admin-bar">
        <div>
          <h1>Leads</h1>
          <p className="admin-muted">
            {leads ? `${leads.length} total` : 'Loading…'}
            {session.user?.email ? ` · ${session.user.email}` : ''}
          </p>
        </div>
        <button className="btn btn-outline" onClick={signOut}>Sign out</button>
      </div>

      {status && <p className="form-note form-error">{status}</p>}
      {leads && leads.length === 0 && (
        <p className="admin-muted">No leads yet. Submissions will appear here.</p>
      )}

      <div className="lead-list">
        {leads && leads.map((l) => (
          <div className="lead-card" key={l.id}>
            <div className="lead-top">
              <span className="lead-name">{l.name}</span>
              <span className="lead-date">{fmtDate(l.created_at)}</span>
            </div>
            <div className="lead-grid">
              <div><span>Phone</span>{l.phone
                ? <a href={`tel:${l.phone}`}>{l.phone}</a> : '—'}</div>
              <div><span>Email</span>{l.email
                ? <a href={`mailto:${l.email}`}>{l.email}</a> : '—'}</div>
              <div><span>Service</span>{l.service || '—'}</div>
              <div><span>Preferred contact</span>{l.preferred_contact || '—'}</div>
              <div><span>Location</span>{l.location || '—'}</div>
              <div><span>Preferred time</span>{l.preferred_time || '—'}</div>
            </div>
            {l.message && <div className="lead-msg">{l.message}</div>}
          </div>
        ))}
      </div>
    </div>
  );
}
