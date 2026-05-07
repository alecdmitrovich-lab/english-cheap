'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { supabase } from '@/lib/supabaseClient';

type Msg = { role: 'user' | 'bot'; content: string };

export default function CoachApp() {
  const [messages, setMessages] = useState<Msg[]>([
    { role: 'bot', content: 'Send me one English sentence. I will correct it and explain the mistake simply.' }
  ]);
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState<string | null>(null);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setEmail(data.user?.email ?? null));
  }, []);

  async function send() {
    if (!text.trim() || loading) return;
    const userText = text.trim();
    setText('');
    setMessages(prev => [...prev, { role: 'user', content: userText }]);
    setLoading(true);

    const { data: sessionData } = await supabase.auth.getSession();
    const token = sessionData.session?.access_token;

    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {})
      },
      body: JSON.stringify({ text: userText })
    });
    const data = await res.json();
    setMessages(prev => [...prev, { role: 'bot', content: data.reply || data.error || 'Something went wrong.' }]);
    setLoading(false);
  }

  async function upgrade() {
    const res = await fetch('/api/checkout', { method: 'POST' });
    const data = await res.json();
    if (data.url) window.location.href = data.url;
    else alert(data.error || 'Checkout not configured yet.');
  }

  return (
    <main className="chatWrap">
      <section className="card chatBox">
        <nav className="nav" style={{paddingBottom: 12, borderBottom: '1px solid var(--line)'}}>
          <Link href="/" className="logo">english.cheap</Link>
          <div className="ctaRow" style={{marginTop: 0}}>
            {email ? <span className="pill">{email}</span> : <Link className="pill" href="/login">Login</Link>}
            <button className="btn" onClick={upgrade}>Upgrade</button>
          </div>
        </nav>
        <div className="messages">
          {messages.map((m, i) => <div key={i} className={`message ${m.role === 'user' ? 'user' : 'bot'}`}>{m.content}</div>)}
          {loading && <div className="message bot">Correcting...</div>}
        </div>
        <div className="inputRow">
          <textarea className="input" value={text} onChange={e => setText(e.target.value)} placeholder="Example: I go yesterday to shop" onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } }} />
          <button className="btn" onClick={send}>Send</button>
        </div>
        <p className="small">MVP note: anonymous users work for testing. Login enables proper usage tracking.</p>
      </section>
    </main>
  );
}
