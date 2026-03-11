import { useState } from 'react';
import type { SwitchDef } from '../../data/switches';

interface Props {
  def: SwitchDef;
  isOn: boolean;
  onToggle: () => void;
}

export default function KeySwitch({ def, isOn, onToggle }: Props) {
  const [coverOpen, setCoverOpen] = useState(false);
  const [pinInput, setPinInput] = useState('');

  // Missile cover: click cover to open, then click button to toggle
  if (def.variant === 'missile') {
    return (
      <div style={{ position: 'relative', width: 44, height: 56, cursor: 'pointer' }}>
        {/* Base button */}
        <div
          onClick={coverOpen ? onToggle : undefined}
          style={{
            position: 'absolute',
            bottom: 0,
            left: 6,
            width: 32,
            height: 32,
            borderRadius: 4,
            background: isOn ? '#DC2626' : '#666',
            boxShadow: isOn ? '0 0 10px rgba(220,38,38,0.5)' : 'inset 0 2px 4px rgba(0,0,0,0.3)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: isOn ? '#fff' : '#444' }} />
        </div>
        {/* Cover */}
        <div
          onClick={() => setCoverOpen(!coverOpen)}
          style={{
            position: 'absolute',
            top: 0,
            left: 2,
            width: 40,
            height: 40,
            background: '#DC2626',
            borderRadius: '4px 4px 0 0',
            border: '2px solid #991B1B',
            transformOrigin: 'bottom center',
            transform: coverOpen ? 'rotateX(-120deg)' : 'rotateX(0deg)',
            transition: 'transform 0.3s',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff',
            fontSize: 8,
            fontWeight: 700,
            fontFamily: 'Inter',
          }}
        >
          {!coverOpen && '⚠'}
        </div>
      </div>
    );
  }

  // PIN code: show 4 dots and click to enter
  if (def.variant === 'pin') {
    const handlePinClick = () => {
      const next = pinInput + '1';
      if (next.length >= 4) {
        setPinInput('');
        onToggle();
      } else {
        setPinInput(next);
      }
    };

    return (
      <div onClick={handlePinClick} style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
        <div style={{ display: 'flex', gap: 4 }}>
          {[0, 1, 2, 3].map(i => (
            <div key={i} style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              background: i < pinInput.length ? 'var(--primary)' : '#ccc',
              transition: 'background 0.1s',
            }} />
          ))}
        </div>
        <div style={{
          width: 40,
          height: 28,
          background: isOn ? 'var(--primary)' : '#555',
          borderRadius: 4,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#fff',
          fontSize: 10,
          fontFamily: 'Inter',
          fontWeight: 600,
        }}>
          ****
        </div>
      </div>
    );
  }

  // Keyhole: click to rotate key
  if (def.variant === 'keyhole') {
    return (
      <div onClick={onToggle} style={{
        width: 44,
        height: 44,
        borderRadius: '50%',
        background: '#4B5563',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.4)',
      }}>
        <div style={{
          width: 6,
          height: 18,
          background: '#1F2937',
          borderRadius: 3,
          transform: isOn ? 'rotate(90deg)' : 'rotate(0deg)',
          transition: 'transform 0.3s',
          position: 'relative',
        }}>
          <div style={{
            position: 'absolute',
            bottom: -2,
            left: -3,
            width: 12,
            height: 8,
            background: '#1F2937',
            borderRadius: 3,
          }} />
        </div>
      </div>
    );
  }

  // Fingerprint
  if (def.variant === 'fingerprint') {
    return (
      <div onClick={onToggle} style={{
        width: 44,
        height: 52,
        borderRadius: 8,
        background: '#1F2937',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        border: `2px solid ${isOn ? '#22C55E' : '#4B5563'}`,
        transition: 'border-color 0.3s',
      }}>
        <div style={{ fontSize: 24, opacity: isOn ? 1 : 0.4, transition: 'opacity 0.3s' }}>
          👆
        </div>
      </div>
    );
  }

  // Card key: swipe animation
  if (def.variant === 'card') {
    return (
      <div onClick={onToggle} style={{
        width: 40,
        height: 52,
        borderRadius: 4,
        background: '#E5E7EB',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 4,
        border: '2px solid #9CA3AF',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          width: 28,
          height: 18,
          borderRadius: 3,
          background: isOn ? 'var(--primary)' : '#9CA3AF',
          transition: 'background 0.3s, transform 0.3s',
          transform: isOn ? 'translateY(0)' : 'translateY(-40px)',
        }} />
        <div style={{
          width: 4,
          height: 4,
          borderRadius: '50%',
          background: isOn ? '#22C55E' : '#EF4444',
        }} />
      </div>
    );
  }

  // Default: generic key-style button
  return (
    <div onClick={onToggle} style={{
      width: 44,
      height: 44,
      borderRadius: def.variant === 'breaker' ? 4 : '50%',
      background: isOn ? 'var(--primary)' : '#555',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: '0 2px 6px rgba(0,0,0,0.3)',
      transition: 'background 0.2s',
    }}>
      <div style={{
        color: '#fff',
        fontSize: 18,
        transform: isOn ? 'rotate(90deg)' : 'rotate(0deg)',
        transition: 'transform 0.3s',
      }}>
        {def.variant === 'padlock' ? (isOn ? '🔓' : '🔒') :
         def.variant === 'ignition' ? '🔑' :
         def.variant === 'breaker' ? (isOn ? 'I' : 'O') :
         def.variant === 'safeLock' ? '⚙' :
         def.variant === 'ship' ? '⚓' : '🔑'}
      </div>
    </div>
  );
}
