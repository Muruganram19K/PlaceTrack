import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { api } from '../api.js';
import ApplicationForm, { STATUSES } from './ApplicationForm.jsx';

export default function Dashboard({ user, onLogout }) {
  const [items, setItems] = useState([]);
  const [filter, setFilter] = useState('All');
  const [query, setQuery] = useState('');
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const call = async (path, options) => {
    setError('');
    try { return await api(path, { ...options, token: user.token }); }
    catch (err) {
      if (err.status === 401) onLogout();
      setError(err.message);
      throw err;
    }
  };
  const load = () => call('/applications').then(setItems).catch(() => {}).finally(() => setLoading(false));
  useEffect(() => { load(); }, []);

  async function save(body, id = editing?._id) {
    try {
      await call(id ? `/applications/${id}` : '/applications', { method: id ? 'PATCH' : 'POST', body });
      setEditing(null);
      load();
    } catch { /* message already shown */ }
  }
  async function remove(item) {
    if (!window.confirm(`Delete ${item.company}?`)) return;
    await call(`/applications/${item._id}`, { method: 'DELETE' }).then(load).catch(() => {});
  }

  const count = (s) => items.filter((i) => i.status === s).length;
  const shown = items.filter((i) => (filter === 'All' || i.status === filter)
    && `${i.company} ${i.role}`.toLowerCase().includes(query.toLowerCase()));

  return (
    <main className="board">
      <header>
        <h1>{user.name}’s placement board</h1>
        <button className="primary" onClick={() => setEditing({})}>Add application</button>
        <button className="text" onClick={onLogout}>Log out</button>
      </header>

      <div className="pipeline">
        {STATUSES.map((s) => (
          <motion.button key={s} layout className={`${s} ${filter === s ? 'on' : ''}`}
            style={{ flexGrow: count(s) + 1 }} whileHover={{ y: -4 }}
            onClick={() => setFilter(filter === s ? 'All' : s)} aria-pressed={filter === s}>
            <b>{count(s)}</b>{s}
          </motion.button>
        ))}
      </div>

      <input type="search" placeholder="Search company or role" aria-label="Search"
        value={query} onChange={(e) => setQuery(e.target.value)} />
      {error && <p className="error" role="alert">{error}</p>}
      {loading ? <p>Loading applications…</p> : !shown.length && <p>No applications here. Add one or clear the filter.</p>}

      <motion.ul layout>
        <AnimatePresence>
          {shown.map((item) => (
            <motion.li key={item._id} layout className={item.status}
              initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, x: -50 }}>
              <div>
                <h3>{item.company}</h3>
                <p>{item.role}</p>
                {item.nextDate && <p>Next: {new Date(item.nextDate).toLocaleDateString()}</p>}
                {item.link && <a href={item.link} target="_blank" rel="noreferrer">Job post</a>}
              </div>
              <select aria-label="Status" value={item.status}
                onChange={(e) => save({ status: e.target.value }, item._id)}>
                {STATUSES.map((s) => <option key={s}>{s}</option>)}
              </select>
              <button className="text" onClick={() => setEditing(item)}>Edit</button>
              <button className="text" onClick={() => remove(item)}>Delete</button>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      <AnimatePresence>
        {editing && <ApplicationForm item={editing} onSave={save} onClose={() => setEditing(null)} />}
      </AnimatePresence>
    </main>
  );
}