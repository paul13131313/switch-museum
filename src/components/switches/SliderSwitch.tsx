import { useState, useRef } from 'react';
import type { SwitchDef } from '../../data/switches';

interface Props {
  def: SwitchDef;
  isOn: boolean;
  onToggle: () => void;
}

const configs: Record<string, { w: number; h: number; vertical?: boolean; trackColor?: string; thumbColor?: string }> = {
  dimmer:      { w: 60, h: 8 },
  fader:       { w: 6, h: 60, vertical: true },
  mini:        { w: 40, h: 6 },
  color:       { w: 56, h: 8, trackColor: 'linear-gradient(90deg, #f00, #0f0, #00f)' },
  thermometer: { w: 8, h: 56, vertical: true, trackColor: '#fee2e2', thumbColor: '#DC2626' },
  progress:    { w: 56, h: 10 },
  neon:        { w: 56, h: 6 },
  retro:       { w: 52, h: 10 },
  vertical:    { w: 8, h: 56, vertical: true },
  arc:         { w: 56, h: 8 },
};

export default function SliderSwitch({ def, isOn, onToggle }: Props) {
  const c = configs[def.variant] || configs.dimmer;
  const [dragging, setDragging] = useState(false);
  const [dragValue, setDragValue] = useState(isOn ? 1 : 0);
  const trackRef = useRef<HTMLDivElement>(null);

  const value = dragging ? dragValue : (isOn ? 1 : 0);

  const handleInteraction = (e: React.MouseEvent) => {
    if (!trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    let ratio: number;
    if (c.vertical) {
      ratio = 1 - (e.clientY - rect.top) / rect.height;
    } else {
      ratio = (e.clientX - rect.left) / rect.width;
    }
    ratio = Math.max(0, Math.min(1, ratio));
    setDragValue(ratio);
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    setDragging(true);
    handleInteraction(e);
  };

  const handleMouseUp = () => {
    if (dragging) {
      const newOn = dragValue >= 0.5;
      if (newOn !== isOn) onToggle();
      setDragging(false);
    }
  };

  const handleClick = () => {
    if (!dragging) onToggle();
  };

  const isVert = c.vertical;
  const fillPercent = value * 100;

  return (
    <div
      ref={trackRef}
      onClick={handleClick}
      onMouseDown={handleMouseDown}
      onMouseMove={dragging ? handleInteraction : undefined}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      style={{
        width: c.w,
        height: c.h,
        borderRadius: c.h / 2,
        background: c.trackColor || '#ddd',
        position: 'relative',
        cursor: 'pointer',
        overflow: 'hidden',
      }}
    >
      {/* Fill */}
      <div style={{
        position: 'absolute',
        ...(isVert
          ? { bottom: 0, left: 0, right: 0, height: `${fillPercent}%` }
          : { top: 0, left: 0, bottom: 0, width: `${fillPercent}%` }),
        background: c.thumbColor || 'var(--primary)',
        borderRadius: c.h / 2,
        transition: dragging ? 'none' : 'all 0.2s',
        ...(def.variant === 'neon' && isOn ? { boxShadow: '0 0 8px var(--primary)' } : {}),
      }} />
      {/* Thumb */}
      <div style={{
        position: 'absolute',
        width: isVert ? c.w + 4 : Math.max(12, c.h + 4),
        height: isVert ? Math.max(12, c.w + 4) : c.h + 4,
        borderRadius: 4,
        background: '#fff',
        border: '1px solid #ccc',
        boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
        transition: dragging ? 'none' : 'all 0.2s',
        ...(isVert
          ? { bottom: `calc(${fillPercent}% - 8px)`, left: -2 }
          : { left: `calc(${fillPercent}% - 8px)`, top: -2 }),
      }} />
    </div>
  );
}
