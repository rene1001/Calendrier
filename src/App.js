import React, { useEffect, useMemo, useState } from 'react';
import Calendar from './components/Calendar';
import Clock from './components/Clock';
import './App.css';

function App() {
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
  const [totalVisits, setTotalVisits] = useState(null);
  const [stats, setStats] = useState(null);

  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const canInstall = useMemo(() => deferredPrompt !== null, [deferredPrompt]);

  useEffect(() => {
    const handler = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  useEffect(() => {
    const run = async () => {
      try {
        const res = await fetch('/api/visit', { method: 'POST' });
        if (!res.ok) return;
        const data = await res.json();
        if (data && typeof data.day === 'number' && typeof data.month === 'number' && typeof data.year === 'number') {
          setStats(data);
        }
      } catch (e) {
        // ignore
      }
    };

    run();
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    setDeferredPrompt(null);
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Calendrier</h1>
        {canInstall && (
          <button
            onClick={handleInstall}
            style={{
              margin: '12px auto 0',
              padding: '10px 16px',
              borderRadius: 10,
              border: '1px solid rgba(255,255,255,0.35)',
              background: 'rgba(255,255,255,0.15)',
              color: 'white',
              cursor: 'pointer'
            }}
          >
            Installer l'application
          </button>
        )}
        <Clock />
        <div style={{ marginTop: 8, fontSize: 14, opacity: 0.85 }}>
          Visites :
          {stats ? (
            <ul style={{ margin: '4px 0 0', paddingLeft: 20, listStyleType: 'disc' }}>
              <li>Aujourd’hui : {stats.day}</li>
              <li>Ce mois : {stats.month}</li>
              <li>Cette année : {stats.year}</li>
            </ul>
          ) : (
            ' —'
          )}
        </div>
      </header>
      <main className="App-main">
        <Calendar year={currentYear} onYearChange={setCurrentYear} />
      </main>
    </div>
  );
}

export default App;
