'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabaseClient';
import Link from 'next/link';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('');

  async function signIn() {
    setStatus('Sending magic link...');
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: `${window.location.origin}/app` }
    });
    setStatus(error ? error.message : 'Check your email for the login link.');
  }

  return (
    <main className="container">
      <nav className="nav"><Link href="/" className="logo">english.cheap</Link><Link className="pill" href="/app">App</Link></nav>
      <section className="card loginBox">
        <h1 style={{fontSize: 44, marginTop: 0}}>Login</h1>
        <p className="small">Enter your email. Supabase will send a magic login link.</p>
        <input className="input" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@email.com" type="email" />
        <div className="ctaRow"><button className="btn" onClick={signIn}>Send login link</button></div>
        {status && <p className="small">{status}</p>}
      </section>
    </main>
  );
}
