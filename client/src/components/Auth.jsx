import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { api } from '../api.js';

const STEPS = ['Applied', 'Assessment', 'Interview', 'Offer'];
const FEATURES = [
  ['Track every stage', 'See where each application stands.'],
  ['Never miss a date', 'Keep test and interview dates together.'],
  ['Private to you', 'Only you can see your applications.'],
];

export default function Auth({ onLogin }) {
  const [isNew, setNew] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setStep((s) => (s + 1) % STEPS.length), 1600);
    return () => clearInterval(timer);
  }, []);

  const open = (register) => {
    setNew(register);
    setError('');
    document.getElementById('account').scrollIntoView({ behavior: 'smooth' });
  };

  async function submit(e) {
    e.preventDefault();
    setBusy(true); setError('');
    try {
      const body = Object.fromEntries(new FormData(e.target));
      onLogin(await api(`/auth/${isNew ? 'register' : 'login'}`, { method: 'POST', body }));
    } catch (err) { setError(err.message); setBusy(false); }
  }

  return (
    <main className="landing">
      <nav>
        <b>PlaceTrack</b>
        <a href="#features">Features</a>
        <button className="primary" onClick={() => open(false)}>Log in</button>
      </nav>

      <section className="hero">
        <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}>
          <h1>Every application, from wishlist to <span>offer letter</span></h1>
          <p>One board for your companies, test dates and interview stages.</p>
          <button className="primary" onClick={() => open(true)}>Start tracking</button>

          <div className="demo">
            {STEPS.map((name, i) => (
              <div key={name} className={i <= step ? 'done' : ''}>
                {i === step && <motion.i layoutId="dot" />}
                {name}
              </div>
            ))}
          </div>
        </motion.div>

        <motion.form id="account" className="panel" onSubmit={submit}
          initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }}>
          <h2>{isNew ? 'Create account' : 'Log in'}</h2>
          {isNew && <label>Name<input name="name" required /></label>}
          <label>Email<input name="email" type="email" required /></label>
          <label>Password<input name="password" type="password" minLength={8} required /></label>
          {error && <p className="error" role="alert">{error}</p>}
          <button className="primary" disabled={busy}>{isNew ? 'Create account' : 'Log in'}</button>
          <button type="button" className="text" onClick={() => { setNew(!isNew); setError(''); }}>
            {isNew ? 'I already have an account' : 'I am new here'}
          </button>
        </motion.form>
      </section>

      <section id="features" className="features">
        {FEATURES.map(([title, text], i) => (
          <motion.article key={title} initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            whileHover={{ y: -8 }} transition={{ delay: i * 0.1 }}>
            <h3>{title}</h3>
            <p>{text}</p>
          </motion.article>
        ))}
      </section>
    </main>
  );
}