import { useState } from 'react';
import type { SwitchDef } from '../../data/switches';

interface Props {
  def: SwitchDef;
  isOn: boolean;
  onToggle: () => void;
}

const configs: Record<string, { size: number; shape: 'circle' | 'square'; color?: string; fontSize?: number }> = {
  round:       { size: 44, shape: 'circle' },
  square:      { size: 44, shape: 'square' },
  emergency:   { size: 56, shape: 'circle', color: '#DC2626' },
  arcade:      { size: 48, shape: 'circle', color: '#EF4444' },
  elevator:    { size: 40, shape: 'circle' },
  doorbell:    { size: 32, shape: 'circle', color: '#D4A574' },
  industrial:  { size: 46, shape: 'square', color: '#4B5563' },
  glow:        { size: 42, shape: 'circle' },
  flat:        { size: 44, shape: 'square' },
  mechanical:  { size: 36, shape: 'square' },
};

export default function PushButton({ def, isOn, onToggle }: Props) {
  const [pressed, setPressed] = useState(false);
  const c = configs[def.variant] || configs.round;

  const baseColor = c.color || (isOn ? 'var(--primary)' : '#bbb');
  const isCircle = c.shape === 'circle';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      {def.variant === 'emergency' && (
        <div style={{
          width: c.size + 16,
          height: c.size + 16,
          borderRadius: '50%',
          border: '3px solid #991B1B',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#7F1D1D',
        }}>
          <div
            onMouseDown={() => setPressed(true)}
            onMouseUp={() => { setPressed(false); onToggle(); }}
            onMouseLeave={() => setPressed(false)}
            style={{
              width: c.size,
              height: c.size,
              borderRadius: '50%',
              background: isOn ? '#DC2626' : '#991B1B',
              cursor: 'pointer',
              transform: pressed ? 'scale(0.92)' : 'scale(1)',
              transition: 'transform 0.1s',
              boxShadow: isOn ? '0 0 15px rgba(220,38,38,0.6)' : 'inset 0 2px 4px rgba(0,0,0,0.3)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              fontSize: 8,
              fontWeight: 700,
              fontFamily: 'Inter',
            }}
          >
            STOP
          </div>
        </div>
      )}
      {def.variant !== 'emergency' && (
        <div
          onMouseDown={() => setPressed(true)}
          onMouseUp={() => { setPressed(false); onToggle(); }}
          onMouseLeave={() => setPressed(false)}
          style={{
            width: c.size,
            height: c.size,
            borderRadius: isCircle ? '50%' : (def.variant === 'flat' ? 4 : 8),
            background: baseColor,
            cursor: 'pointer',
            transform: pressed ? 'scale(0.9) translateY(2px)' : 'scale(1)',
            transition: 'transform 0.1s, box-shadow 0.1s',
            boxShadow: pressed
              ? 'inset 0 2px 4px rgba(0,0,0,0.3)'
              : (def.variant === 'glow' && isOn
                ? `0 4px 8px rgba(0,0,0,0.2), 0 0 15px rgba(31,97,247,0.4)`
                : '0 4px 8px rgba(0,0,0,0.2)'),
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: def.variant === 'mechanical' ? '2px solid #666' : 'none',
          }}
        >
          {def.variant === 'elevator' && (
            <div style={{ width: 6, height: 6, borderRadius: '50%', background: isOn ? '#fff' : 'rgba(255,255,255,0.3)' }} />
          )}
          {def.variant === 'arcade' && (
            <div style={{ width: c.size - 12, height: c.size - 12, borderRadius: '50%', border: '2px solid rgba(255,255,255,0.3)' }} />
          )}
        </div>
      )}
    </div>
  );
}
