import { useState, useEffect } from 'react';
import type { SwitchDef } from '../../data/switches';

interface Props {
  def: SwitchDef;
  isOn: boolean;
  onToggle: () => void;
}

export default function NaturalSwitch({ def, isOn, onToggle }: Props) {
  const [flicker, setFlicker] = useState(1);

  // Candle flicker
  useEffect(() => {
    if ((def.variant === 'candle' || def.variant === 'bonfire' || def.variant === 'match') && isOn) {
      const interval = setInterval(() => {
        setFlicker(0.6 + Math.random() * 0.4);
      }, 100);
      return () => clearInterval(interval);
    }
  }, [isOn, def.variant]);

  // Firefly glow
  const [fireflyBright, setFireflyBright] = useState(0);
  useEffect(() => {
    if (def.variant === 'firefly' && isOn) {
      const interval = setInterval(() => {
        setFireflyBright(prev => (prev + 0.05) % 1);
      }, 50);
      return () => clearInterval(interval);
    }
  }, [isOn, def.variant]);



  if (def.variant === 'candle') {
    return (
      <div onClick={onToggle} style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        {isOn && (
          <div style={{
            width: 12,
            height: 16,
            background: `radial-gradient(ellipse, #FFD700 20%, #FF6600 60%, transparent 70%)`,
            borderRadius: '50% 50% 20% 20%',
            opacity: flicker,
            marginBottom: -2,
            filter: 'blur(1px)',
          }} />
        )}
        <div style={{
          width: 16,
          height: 32,
          background: 'linear-gradient(180deg, #FFF8DC, #F5DEB3)',
          borderRadius: '2px 2px 4px 4px',
        }} />
      </div>
    );
  }

  if (def.variant === 'water') {
    return (
      <div onClick={onToggle} style={{
        width: 48,
        height: 48,
        borderRadius: '50%',
        background: isOn ? 'radial-gradient(circle, #60A5FA, #2563EB)' : '#ddd',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'all 0.3s',
        boxShadow: isOn ? '0 0 15px rgba(37,99,235,0.4)' : 'none',
      }}>
        <span style={{ fontSize: 20 }}>{isOn ? '💧' : '○'}</span>
      </div>
    );
  }

  if (def.variant === 'hourglass') {
    return (
      <div onClick={onToggle} style={{
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transform: isOn ? 'rotate(180deg)' : 'rotate(0deg)',
        transition: 'transform 0.5s',
      }}>
        <span style={{ fontSize: 32 }}>⏳</span>
      </div>
    );
  }

  if (def.variant === 'pendulum') {
    return (
      <div onClick={onToggle} style={{
        width: 48,
        height: 56,
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}>
        <div style={{ width: 2, height: 36, background: '#666', transformOrigin: 'top center', animation: isOn ? 'pendulum 1.5s infinite ease-in-out' : 'none' }}>
          <div style={{ width: 14, height: 14, borderRadius: '50%', background: isOn ? 'var(--primary)' : '#999', position: 'absolute', bottom: -7, left: -6 }} />
        </div>
      </div>
    );
  }

  if (def.variant === 'windmill') {
    return (
      <div onClick={onToggle} style={{
        width: 48,
        height: 48,
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}>
        <div style={{
          fontSize: 28,
          animation: isOn ? 'spin 2s linear infinite' : 'none',
          transition: 'color 0.2s',
        }}>
          {isOn ? '🌀' : '✦'}
        </div>
      </div>
    );
  }

  if (def.variant === 'match') {
    return (
      <div onClick={onToggle} style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        {isOn && (
          <div style={{
            width: 8,
            height: 12,
            background: `radial-gradient(ellipse, #FFD700 30%, #FF4500 70%, transparent 80%)`,
            borderRadius: '50% 50% 20% 20%',
            opacity: flicker,
            marginBottom: -2,
            filter: 'blur(0.5px)',
          }} />
        )}
        <div style={{
          width: 4,
          height: 36,
          background: '#D4A574',
          borderRadius: 1,
        }}>
          <div style={{
            width: 6,
            height: 8,
            background: isOn ? '#DC2626' : '#8B4513',
            borderRadius: '50% 50% 0 0',
            position: 'relative',
            left: -1,
            top: -2,
          }} />
        </div>
      </div>
    );
  }

  if (def.variant === 'bonfire') {
    return (
      <div onClick={onToggle} style={{
        width: 52,
        height: 52,
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
      }}>
        <span style={{
          fontSize: 28,
          opacity: isOn ? flicker : 0.3,
          transition: 'opacity 0.1s',
          filter: isOn ? `brightness(${flicker + 0.5})` : 'none',
        }}>
          🔥
        </span>
      </div>
    );
  }

  if (def.variant === 'firefly') {
    return (
      <div onClick={onToggle} style={{
        width: 48,
        height: 48,
        borderRadius: '50%',
        background: '#1a1a2e',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
      }}>
        <div style={{
          width: 10,
          height: 10,
          borderRadius: '50%',
          background: isOn ? '#84CC16' : '#333',
          boxShadow: isOn ? `0 0 ${10 + Math.sin(fireflyBright * Math.PI * 2) * 8}px rgba(132,204,22,${0.3 + Math.sin(fireflyBright * Math.PI * 2) * 0.4})` : 'none',
          transition: 'background 0.3s',
        }} />
      </div>
    );
  }

  if (def.variant === 'moon') {
    return (
      <div onClick={onToggle} style={{
        width: 48,
        height: 48,
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#0f172a',
        borderRadius: '50%',
      }}>
        <span style={{ fontSize: 24, transition: 'opacity 0.3s' }}>
          {isOn ? '🌕' : '🌑'}
        </span>
      </div>
    );
  }

  // Sundial
  return (
    <div onClick={onToggle} style={{
      width: 48,
      height: 48,
      borderRadius: '50%',
      background: isOn ? '#FEF3C7' : '#ddd',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      transition: 'background 0.3s',
      boxShadow: isOn ? '0 0 10px rgba(245,158,11,0.3)' : 'none',
    }}>
      <span style={{ fontSize: 22 }}>{isOn ? '☀' : '◷'}</span>
    </div>
  );
}
