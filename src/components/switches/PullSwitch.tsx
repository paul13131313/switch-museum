import { useState } from 'react';
import type { SwitchDef } from '../../data/switches';

interface Props {
  def: SwitchDef;
  isOn: boolean;
  onToggle: () => void;
}

const configs: Record<string, { cordColor: string; handleShape: 'circle' | 'rect' | 'triangle'; handleColor: string }> = {
  light:       { cordColor: '#8B7355', handleShape: 'circle', handleColor: '#D4A574' },
  emergency:   { cordColor: '#DC2626', handleShape: 'triangle', handleColor: '#DC2626' },
  shower:      { cordColor: '#9CA3AF', handleShape: 'rect', handleColor: '#E5E7EB' },
  fan:         { cordColor: '#666', handleShape: 'circle', handleColor: '#444' },
  chain:       { cordColor: '#9CA3AF', handleShape: 'circle', handleColor: '#9CA3AF' },
  curtain:     { cordColor: '#D4A574', handleShape: 'rect', handleColor: '#8B7355' },
  lamp:        { cordColor: '#F59E0B', handleShape: 'circle', handleColor: '#F59E0B' },
  vintage:     { cordColor: '#8B7355', handleShape: 'circle', handleColor: '#654321' },
  fluorescent: { cordColor: '#fff', handleShape: 'rect', handleColor: '#E5E7EB' },
  rope:        { cordColor: '#D4A574', handleShape: 'rect', handleColor: '#A0522D' },
};

export default function PullSwitch({ def, onToggle }: Props) {
  const c = configs[def.variant] || configs.light;
  const [pulling, setPulling] = useState(false);

  const pullOffset = pulling ? 16 : 0;

  const handleMouseDown = () => setPulling(true);
  const handleMouseUp = () => {
    if (pulling) {
      setPulling(false);
      onToggle();
    }
  };

  return (
    <div
      style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', cursor: 'pointer', userSelect: 'none' }}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onMouseLeave={() => setPulling(false)}
    >
      {/* Cord */}
      <div style={{
        width: def.variant === 'chain' ? 3 : 2,
        height: 24 + pullOffset,
        background: c.cordColor,
        transition: 'height 0.1s',
        ...(def.variant === 'chain' ? {
          backgroundImage: `repeating-linear-gradient(0deg, ${c.cordColor} 0px, ${c.cordColor} 3px, transparent 3px, transparent 5px)`,
        } : {}),
      }} />
      {/* Handle */}
      {c.handleShape === 'circle' && (
        <div style={{
          width: 16,
          height: 16,
          borderRadius: '50%',
          background: c.handleColor,
          boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
          transform: pulling ? 'scale(1.1)' : 'scale(1)',
          transition: 'transform 0.1s',
        }} />
      )}
      {c.handleShape === 'rect' && (
        <div style={{
          width: 14,
          height: 20,
          borderRadius: 3,
          background: c.handleColor,
          boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
          transform: pulling ? 'scale(1.1)' : 'scale(1)',
          transition: 'transform 0.1s',
        }} />
      )}
      {c.handleShape === 'triangle' && (
        <div style={{
          width: 0,
          height: 0,
          borderLeft: '10px solid transparent',
          borderRight: '10px solid transparent',
          borderTop: `16px solid ${c.handleColor}`,
          transform: pulling ? 'scale(1.1)' : 'scale(1)',
          transition: 'transform 0.1s',
        }} />
      )}
    </div>
  );
}
