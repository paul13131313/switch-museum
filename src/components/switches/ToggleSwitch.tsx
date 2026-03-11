import type { SwitchDef } from '../../data/switches';

interface Props {
  def: SwitchDef;
  isOn: boolean;
  onToggle: () => void;
}

const variantStyles: Record<string, { trackW: number; trackH: number; thumbSize: number; radius: number; trackColor?: string }> = {
  mini:     { trackW: 36, trackH: 18, thumbSize: 14, radius: 9 },
  large:    { trackW: 56, trackH: 28, thumbSize: 22, radius: 14 },
  vertical: { trackW: 24, trackH: 48, thumbSize: 20, radius: 12 },
  colorful: { trackW: 44, trackH: 22, thumbSize: 18, radius: 11, trackColor: '#FF5C24' },
  label:    { trackW: 52, trackH: 26, thumbSize: 20, radius: 13 },
  neon:     { trackW: 44, trackH: 22, thumbSize: 18, radius: 11 },
  glass:    { trackW: 44, trackH: 22, thumbSize: 18, radius: 11 },
  matte:    { trackW: 44, trackH: 22, thumbSize: 18, radius: 4 },
  '3d':     { trackW: 48, trackH: 24, thumbSize: 20, radius: 12 },
  retro:    { trackW: 50, trackH: 24, thumbSize: 20, radius: 4 },
};

export default function ToggleSwitch({ def, isOn, onToggle }: Props) {
  const v = variantStyles[def.variant] || variantStyles.mini;
  const isVertical = def.variant === 'vertical';

  const trackStyle: React.CSSProperties = {
    width: v.trackW,
    height: v.trackH,
    borderRadius: v.radius,
    background: isOn ? (v.trackColor || 'var(--primary)') : '#ccc',
    position: 'relative',
    cursor: 'pointer',
    transition: 'background 0.2s',
    flexShrink: 0,
    ...(def.variant === 'neon' && isOn ? { boxShadow: '0 0 10px var(--primary), 0 0 20px rgba(31,97,247,0.3)' } : {}),
    ...(def.variant === 'glass' ? { opacity: 0.85, background: isOn ? 'rgba(31,97,247,0.7)' : 'rgba(200,200,200,0.5)', backdropFilter: 'blur(4px)' } : {}),
    ...(def.variant === '3d' ? { boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.3)' } : {}),
    ...(isVertical ? { width: v.trackW, height: v.trackH } : {}),
  };

  const thumbOffset = isVertical
    ? { left: (v.trackW - v.thumbSize) / 2, top: isOn ? 2 : v.trackH - v.thumbSize - 2 }
    : { top: (v.trackH - v.thumbSize) / 2, left: isOn ? v.trackW - v.thumbSize - 2 : 2 };

  const thumbStyle: React.CSSProperties = {
    position: 'absolute',
    width: v.thumbSize,
    height: v.thumbSize,
    borderRadius: def.variant === 'matte' || def.variant === 'retro' ? 2 : '50%',
    background: '#fff',
    transition: 'all 0.2s',
    boxShadow: '0 1px 3px rgba(0,0,0,0.3)',
    ...thumbOffset,
    ...(def.variant === '3d' ? { boxShadow: '0 2px 4px rgba(0,0,0,0.4), inset 0 -1px 2px rgba(0,0,0,0.1)' } : {}),
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
      {def.variant === 'label' && (
        <div style={{ fontSize: 9, fontFamily: 'Inter', fontWeight: 700, color: isOn ? 'var(--primary)' : '#999' }}>
          {isOn ? 'ON' : 'OFF'}
        </div>
      )}
      <div style={trackStyle} onClick={onToggle}>
        <div style={thumbStyle} />
      </div>
    </div>
  );
}
