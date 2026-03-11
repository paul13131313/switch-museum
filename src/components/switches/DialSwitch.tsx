import { useRef } from 'react';
import type { SwitchDef } from '../../data/switches';

interface Props {
  def: SwitchDef;
  isOn: boolean;
  onToggle: () => void;
}

const configs: Record<string, { size: number; color?: string; knobColor?: string; ticks?: boolean }> = {
  volume:     { size: 48, ticks: true },
  radio:      { size: 44, color: '#8B7355', ticks: true },
  safe:       { size: 52, color: '#4B5563', ticks: true },
  timer:      { size: 46, ticks: true },
  gas:        { size: 44, knobColor: '#1F2937' },
  washer:     { size: 50, color: '#E5E7EB', knobColor: '#9CA3AF', ticks: true },
  retroRadio: { size: 42, color: '#D4A574', knobColor: '#8B7355' },
  amp:        { size: 46, knobColor: '#111', ticks: true },
  thermostat: { size: 50, ticks: true },
  mixer:      { size: 40 },
};

export default function DialSwitch({ def, isOn, onToggle }: Props) {
  const c = configs[def.variant] || configs.volume;
  const knobRef = useRef<HTMLDivElement>(null);

  const rotation = isOn ? 270 : 0;

  const handleClick = () => {
    onToggle();
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
      <div style={{ position: 'relative', width: c.size, height: c.size }}>
        {/* Ticks */}
        {c.ticks && Array.from({ length: 11 }).map((_, i) => {
          const angle = (i * 270 / 10) - 135;
          const rad = (angle * Math.PI) / 180;
          const r = c.size / 2 + 2;
          return (
            <div key={i} style={{
              position: 'absolute',
              width: 2,
              height: i % 5 === 0 ? 6 : 4,
              background: '#999',
              left: c.size / 2 + Math.cos(rad) * r - 1,
              top: c.size / 2 + Math.sin(rad) * r - 2,
              transform: `rotate(${angle + 90}deg)`,
            }} />
          );
        })}
        {/* Knob */}
        <div
          ref={knobRef}
          onClick={handleClick}
          style={{
            width: c.size,
            height: c.size,
            borderRadius: '50%',
            background: c.knobColor || (c.color || '#555'),
            cursor: 'pointer',
            transform: `rotate(${rotation}deg)`,
            transition: 'transform 0.3s ease-out',
            boxShadow: '0 2px 6px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.1)',
            position: 'relative',
          }}
        >
          {/* Indicator line */}
          <div style={{
            position: 'absolute',
            width: 3,
            height: c.size / 2 - 4,
            background: isOn ? 'var(--primary)' : '#fff',
            borderRadius: 2,
            top: 4,
            left: c.size / 2 - 1.5,
            transition: 'background 0.2s',
          }} />
        </div>
      </div>
    </div>
  );
}
