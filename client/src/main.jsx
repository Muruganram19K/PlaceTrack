import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { MotionConfig } from 'framer-motion';
import Auth from './components/Auth.jsx';
import Dashboard from './components/Dashboard.jsx';
import './styles.css';

function App() {
  const [user, setUser] = useState(() => JSON.parse(sessionStorage.getItem('user') || 'null'));
  const save = (next) => {
    next ? sessionStorage.setItem('user', JSON.stringify(next)) : sessionStorage.removeItem('user');
    setUser(next);
  };
  return (
    <MotionConfig reducedMotion="user">
      {user ? <Dashboard user={user} onLogout={() => save(null)} /> : <Auth onLogin={save} />}
    </MotionConfig>
  );
}
createRoot(document.getElementById('root')).render(<App />);