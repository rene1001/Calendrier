import React, { useEffect, useMemo, useState } from 'react';
import Calendar from './components/Calendar';
import Clock from './components/Clock';
import './App.css';

function App() {
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());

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
      </header>
      <main className="App-main">
        <Calendar year={currentYear} onYearChange={setCurrentYear} />
      </main>
    </div>
  );
}

export default App;
