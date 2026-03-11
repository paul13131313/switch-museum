import { useState, useEffect } from 'react';

interface Props {
  show: boolean;
  onReset: () => void;
}

export default function EasterEgg({ show, onReset }: Props) {
  const [phase, setPhase] = useState(0);
  // 0: hidden, 1: blackout, 2: text1, 3: text2, 4: reset button

  useEffect(() => {
    if (!show) {
      setPhase(0);
      return;
    }
    setPhase(1);
    const t1 = setTimeout(() => setPhase(2), 500);
    const t2 = setTimeout(() => setPhase(3), 2000);
    const t3 = setTimeout(() => setPhase(4), 3500);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [show]);

  if (!show && phase === 0) return null;

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: phase >= 1 ? '#000' : 'transparent',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 16,
      zIndex: 100,
      transition: 'background 0.5s',
    }}>
      {phase >= 2 && (
        <div style={{
          fontFamily: 'Inter, sans-serif',
          fontWeight: 700,
          fontSize: 'clamp(16px, 3vw, 28px)',
          color: 'var(--accent)',
          textAlign: 'center',
          opacity: phase >= 2 ? 1 : 0,
          transition: 'opacity 0.5s',
          padding: '0 20px',
        }}>
          You turned off the entire museum.
        </div>
      )}
      {phase >= 3 && (
        <div style={{
          fontFamily: 'Inter, sans-serif',
          fontWeight: 500,
          fontSize: 'clamp(12px, 2vw, 18px)',
          color: '#888',
          textAlign: 'center',
          opacity: phase >= 3 ? 1 : 0,
          transition: 'opacity 0.5s',
          padding: '0 20px',
        }}>
          Now who's going to turn them back on?
        </div>
      )}
      {phase >= 4 && (
        <button
          onClick={onReset}
          style={{
            fontFamily: 'Inter, sans-serif',
            fontWeight: 700,
            fontSize: 14,
            padding: '12px 32px',
            borderRadius: 8,
            border: 'none',
            background: 'var(--accent)',
            color: '#fff',
            cursor: 'pointer',
            marginTop: 24,
            boxShadow: '0 0 20px rgba(255,92,36,0.5)',
            opacity: phase >= 4 ? 1 : 0,
            transition: 'opacity 0.5s',
            letterSpacing: '0.1em',
          }}
        >
          RESET
        </button>
      )}
    </div>
  );
}
