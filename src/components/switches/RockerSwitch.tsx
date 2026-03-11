import type { SwitchDef } from '../../data/switches';

interface Props {
  def: SwitchDef;
  isOn: boolean;
  onToggle: () => void;
}

const variantConfig: Record<string, { w: number; h: number; color?: string; borderRadius?: number }> = {
  american:   { w: 28, h: 48 },
  european:   { w: 40, h: 40, borderRadius: 20 },
  industrial: { w: 32, h: 52, color: '#666' },
  designer:   { w: 36, h: 44, borderRadius: 8 },
  retro:      { w: 30, h: 50, color: '#8B7355' },
  miniature:  { w: 20, h: 36 },
  wide:       { w: 50, h: 36 },
  glow:       { w: 32, h: 48 },
  wood:       { w: 34, h: 48, color: '#A0522D' },
  metallic:   { w: 32, h: 48, color: '#9CA3AF' },
};

export default function RockerSwitch({ def, isOn, onToggle }: Props) {
  const v = variantConfig[def.variant] || variantConfig.american;

  return (
    <div
      onClick={onToggle}
      style={{
        width: v.w,
        height: v.h,
        borderRadius: v.borderRadius ?? 4,
        background: '#e0e0e0',
        border: '2px solid #bbb',
        position: 'relative',
        cursor: 'pointer',
        overflow: 'hidden',
        boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.2)',
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          height: '50%',
          ...(isOn ? { top: 0 } : { bottom: 0 }),
          background: isOn ? (v.color || 'var(--primary)') : (v.color || '#999'),
          transition: 'all 0.15s',
          borderRadius: v.borderRadius ? v.borderRadius - 2 : 2,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div style={{
          width: Math.min(v.w - 12, 20),
          height: 2,
          background: isOn ? 'rgba(255,255,255,0.6)' : 'rgba(255,255,255,0.3)',
          borderRadius: 1,
        }} />
      </div>
      {def.variant === 'glow' && isOn && (
        <div style={{
          position: 'absolute', inset: 0,
          boxShadow: 'inset 0 0 10px rgba(31,97,247,0.5)',
          borderRadius: v.borderRadius ?? 4,
          pointerEvents: 'none',
        }} />
      )}
    </div>
  );
}
