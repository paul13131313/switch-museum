import { useState, useRef } from 'react';
import type { SwitchDef } from '../../data/switches';

interface Props {
  def: SwitchDef;
  isOn: boolean;
  onToggle: () => void;
}

export default function TouchSwitch({ def, isOn, onToggle }: Props) {
  const [pressTimer, setPressTimer] = useState<ReturnType<typeof setTimeout> | null>(null);
  const [tapCount, setTapCount] = useState(0);
  const [shakeCount, setShakeCount] = useState(0);
  const [hoverTime, setHoverTime] = useState(0);
  const hoverInterval = useRef<ReturnType<typeof setInterval> | null>(null);
  const tapTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [progress, setProgress] = useState(0);

  // Tap
  if (def.variant === 'tap') {
    return (
      <div onClick={onToggle} style={{
        width: 48,
        height: 48,
        borderRadius: '50%',
        background: isOn ? 'var(--primary)' : '#ddd',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'all 0.15s',
        boxShadow: isOn ? '0 0 12px rgba(31,97,247,0.4)' : 'none',
      }}>
        <span style={{ fontSize: 11, color: isOn ? '#fff' : '#888', fontFamily: 'Inter', fontWeight: 600 }}>TAP</span>
      </div>
    );
  }

  // Long Press
  if (def.variant === 'longPress') {
    const handleDown = () => {
      setProgress(0);
      const start = Date.now();
      const timer = setInterval(() => {
        const elapsed = Date.now() - start;
        setProgress(Math.min(elapsed / 2000, 1));
        if (elapsed >= 2000) {
          clearInterval(timer);
          onToggle();
          setProgress(0);
        }
      }, 50);
      setPressTimer(timer as any);
    };
    const handleUp = () => {
      if (pressTimer) clearInterval(pressTimer);
      setProgress(0);
    };

    return (
      <div
        onMouseDown={handleDown}
        onMouseUp={handleUp}
        onMouseLeave={handleUp}
        style={{
          width: 48,
          height: 48,
          borderRadius: '50%',
          background: `conic-gradient(var(--primary) ${progress * 360}deg, ${isOn ? 'rgba(31,97,247,0.3)' : '#ddd'} ${progress * 360}deg)`,
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div style={{
          width: 38,
          height: 38,
          borderRadius: '50%',
          background: isOn ? 'var(--primary)' : '#f5f5f5',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <span style={{ fontSize: 9, color: isOn ? '#fff' : '#888', fontFamily: 'Inter', fontWeight: 600 }}>HOLD</span>
        </div>
      </div>
    );
  }

  // Double Tap
  if (def.variant === 'doubleTap') {
    const handleTap = () => {
      if (tapTimeout.current) {
        clearTimeout(tapTimeout.current);
        tapTimeout.current = null;
        setTapCount(0);
        onToggle();
      } else {
        setTapCount(1);
        tapTimeout.current = setTimeout(() => {
          setTapCount(0);
          tapTimeout.current = null;
        }, 400);
      }
    };

    return (
      <div onClick={handleTap} style={{
        width: 48,
        height: 48,
        borderRadius: '50%',
        background: isOn ? 'var(--primary)' : '#ddd',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'all 0.15s',
        border: tapCount > 0 ? '2px solid var(--accent)' : '2px solid transparent',
      }}>
        <span style={{ fontSize: 9, color: isOn ? '#fff' : '#888', fontFamily: 'Inter', fontWeight: 600 }}>x2</span>
      </div>
    );
  }

  // Swipe
  if (def.variant === 'swipe') {
    const startX = useRef(0);
    return (
      <div
        onMouseDown={e => { startX.current = e.clientX; }}
        onMouseUp={e => {
          if (Math.abs(e.clientX - startX.current) > 30) onToggle();
        }}
        style={{
          width: 56,
          height: 32,
          borderRadius: 16,
          background: isOn ? 'var(--primary)' : '#ddd',
          cursor: 'grab',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'background 0.2s',
        }}
      >
        <span style={{ fontSize: 16, color: isOn ? '#fff' : '#888' }}>→</span>
      </div>
    );
  }

  // Shake (5 rapid clicks)
  if (def.variant === 'shake') {
    const shakeTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
    const handleShake = () => {
      const next = shakeCount + 1;
      if (next >= 5) {
        setShakeCount(0);
        onToggle();
      } else {
        setShakeCount(next);
        if (shakeTimeout.current) clearTimeout(shakeTimeout.current);
        shakeTimeout.current = setTimeout(() => setShakeCount(0), 800);
      }
    };

    return (
      <div onClick={handleShake} style={{
        width: 48,
        height: 48,
        borderRadius: 8,
        background: isOn ? 'var(--primary)' : '#ddd',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 2,
        animation: shakeCount > 0 ? 'shake 0.1s infinite' : 'none',
      }}>
        <span style={{ fontSize: 9, color: isOn ? '#fff' : '#888', fontFamily: 'Inter', fontWeight: 600 }}>x5</span>
        <div style={{ display: 'flex', gap: 2 }}>
          {[0,1,2,3,4].map(i => (
            <div key={i} style={{ width: 4, height: 4, borderRadius: '50%', background: i < shakeCount ? 'var(--accent)' : 'rgba(0,0,0,0.15)' }} />
          ))}
        </div>
      </div>
    );
  }

  // Hover (3 seconds)
  if (def.variant === 'hover') {
    const handleEnter = () => {
      setHoverTime(0);
      hoverInterval.current = setInterval(() => {
        setHoverTime(prev => {
          if (prev >= 3) {
            if (hoverInterval.current) clearInterval(hoverInterval.current);
            onToggle();
            return 0;
          }
          return prev + 0.1;
        });
      }, 100);
    };
    const handleLeave = () => {
      if (hoverInterval.current) clearInterval(hoverInterval.current);
      setHoverTime(0);
    };

    return (
      <div
        onMouseEnter={handleEnter}
        onMouseLeave={handleLeave}
        style={{
          width: 48,
          height: 48,
          borderRadius: '50%',
          background: `conic-gradient(var(--primary) ${(hoverTime / 3) * 360}deg, ${isOn ? 'rgba(31,97,247,0.3)' : '#ddd'} ${(hoverTime / 3) * 360}deg)`,
          cursor: 'default',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div style={{
          width: 38,
          height: 38,
          borderRadius: '50%',
          background: isOn ? 'var(--primary)' : '#f5f5f5',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <span style={{ fontSize: 9, color: isOn ? '#fff' : '#888', fontFamily: 'Inter', fontWeight: 600 }}>3s</span>
        </div>
      </div>
    );
  }

  // Triple Knock
  if (def.variant === 'knock') {
    const knockTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
    const [knockCount, setKnockCount] = useState(0);
    const handleKnock = () => {
      const next = knockCount + 1;
      if (next >= 3) {
        setKnockCount(0);
        onToggle();
      } else {
        setKnockCount(next);
        if (knockTimeout.current) clearTimeout(knockTimeout.current);
        knockTimeout.current = setTimeout(() => setKnockCount(0), 600);
      }
    };

    return (
      <div onClick={handleKnock} style={{
        width: 48,
        height: 48,
        borderRadius: 8,
        background: isOn ? 'var(--primary)' : '#ddd',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 3,
      }}>
        <span style={{ fontSize: 9, color: isOn ? '#fff' : '#888', fontFamily: 'Inter', fontWeight: 600 }}>KNOCK</span>
        <div style={{ display: 'flex', gap: 3 }}>
          {[0,1,2].map(i => (
            <div key={i} style={{ width: 6, height: 6, borderRadius: '50%', background: i < knockCount ? 'var(--accent)' : 'rgba(0,0,0,0.15)' }} />
          ))}
        </div>
      </div>
    );
  }

  // Pattern Lock & Pinch & Grip: simplified to click
  return (
    <div onClick={onToggle} style={{
      width: 48,
      height: 48,
      borderRadius: def.variant === 'pattern' ? 4 : '50%',
      background: isOn ? 'var(--primary)' : '#ddd',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      transition: 'all 0.15s',
    }}>
      <span style={{ fontSize: 9, color: isOn ? '#fff' : '#888', fontFamily: 'Inter', fontWeight: 600 }}>
        {def.variant === 'pinch' ? '⇿' : def.variant === 'grip' ? '✊' : '⊞'}
      </span>
    </div>
  );
}
