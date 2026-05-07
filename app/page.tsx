import Link from 'next/link';

export default function Home() {
  return (
    <main className="container">
      <nav className="nav">
        <div className="logo">english.cheap</div>
        <Link className="pill" href="/app">Open coach</Link>
      </nav>

      <section className="hero">
        <div>
          <h1 className="h1">Speak English daily with AI.</h1>
          <p className="lead">Get corrected instantly. No boring grammar lessons. Just practical English for work, travel, interviews and real life.</p>
          <div className="ctaRow">
            <Link className="btn" href="/app">Start free</Link>
            <a className="btn secondary" href="#pricing">View pricing</a>
          </div>
          <p className="small">Free: 5 corrections/day. Pro: unlimited text corrections.</p>
        </div>

        <div className="card">
          <div className="small">Live product preview</div>
          <div className="demoMsg demoUser">I go yesterday to shop</div>
          <div className="demoMsg demoBot">✅ Correct: I went to the shop yesterday.\n💡 Why: Use “went” for past time.\n🔁 Try again: I went to the shop yesterday.</div>
          <div className="demoMsg demoUser">I need speak better for job interview</div>
          <div className="demoMsg demoBot">✅ Better: I need to speak better English for a job interview.\n💡 Why: Use “need to + verb”.</div>
        </div>
      </section>

      <section className="grid">
        <div className="card feature"><h3>1. Write</h3><p>Send any sentence you would normally say in English.</p></div>
        <div className="card feature"><h3>2. Get corrected</h3><p>The coach fixes mistakes and explains them in one simple line.</p></div>
        <div className="card feature"><h3>3. Repeat</h3><p>Build a daily habit with short practical speaking tasks.</p></div>
      </section>

      <section id="pricing" className="card" style={{ marginBottom: 40 }}>
        <h2 style={{fontSize: 42, marginTop: 0}}>Simple pricing</h2>
        <div className="grid" style={{marginBottom: 0}}>
          <div className="card feature"><h3>Free</h3><p>5 corrections per day. Perfect to test the coach.</p></div>
          <div className="card feature"><h3>Pro — $4.99/mo</h3><p>Unlimited text corrections, daily tasks, interview and work modes.</p></div>
          <div className="card feature"><h3>Later</h3><p>Voice correction and niche packs: job, relocation, business English.</p></div>
        </div>
        <div className="ctaRow"><Link className="btn" href="/app">Start free</Link></div>
      </section>
    </main>
  );
}
