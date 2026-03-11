import type { SwitchDef } from '../../data/switches';

interface Props {
  def: SwitchDef;
  isOn: boolean;
  onToggle: () => void;
}

export default function SpecialSwitch({ def, isOn, onToggle }: Props) {

  // Frankenstein / Time Machine lever
  if (def.variant === 'frankenstein' || def.variant === 'timeMachine') {
    return (
      <div onClick={onToggle} style={{
        width: 32,
        height: 60,
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        position: 'relative',
      }}>
        <div style={{
          width: 8,
          height: 44,
          background: def.variant === 'frankenstein' ? '#4B5563' : '#C0C0C0',
          borderRadius: 4,
          transformOrigin: 'bottom center',
          transform: isOn ? 'rotate(45deg)' : 'rotate(-45deg)',
          transition: 'transform 0.3s',
          position: 'absolute',
          bottom: 8,
        }}>
          <div style={{
            width: 16,
            height: 16,
            borderRadius: '50%',
            background: def.variant === 'frankenstein' ? '#DC2626' : '#FFD700',
            position: 'absolute',
            top: -8,
            left: -4,
            boxShadow: isOn ? `0 0 10px ${def.variant === 'frankenstein' ? 'rgba(220,38,38,0.5)' : 'rgba(255,215,0,0.5)'}` : 'none',
          }} />
        </div>
        <div style={{
          width: 24,
          height: 8,
          background: '#374151',
          borderRadius: 2,
          position: 'absolute',
          bottom: 0,
        }} />
      </div>
    );
  }

  // Showa rotary
  if (def.variant === 'showa') {
    return (
      <div onClick={onToggle} style={{
        width: 48,
        height: 48,
        borderRadius: '50%',
        background: '#F5DEB3',
        border: '3px solid #8B7355',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.2)',
      }}>
        <div style={{
          width: 20,
          height: 20,
          borderRadius: '50%',
          background: '#8B7355',
          transform: isOn ? 'rotate(90deg)' : 'rotate(0deg)',
          transition: 'transform 0.3s',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <div style={{ width: 12, height: 2, background: '#F5DEB3', borderRadius: 1 }} />
        </div>
      </div>
    );
  }

  // Space console
  if (def.variant === 'space') {
    return (
      <div onClick={onToggle} style={{
        width: 52,
        height: 36,
        borderRadius: 4,
        background: '#111827',
        border: '2px solid #374151',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 4,
      }}>
        {[0,1,2].map(i => (
          <div key={i} style={{
            width: 8,
            height: 8,
            borderRadius: '50%',
            background: isOn ? ['#22C55E', '#EAB308', '#3B82F6'][i] : '#333',
            boxShadow: isOn ? `0 0 6px ${['#22C55E', '#EAB308', '#3B82F6'][i]}` : 'none',
            transition: 'all 0.2s',
            transitionDelay: `${i * 0.1}s`,
          }} />
        ))}
      </div>
    );
  }

  // Switchboard plug
  if (def.variant === 'switchboard') {
    return (
      <div onClick={onToggle} style={{
        width: 44,
        height: 44,
        background: '#1F2937',
        borderRadius: 4,
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        border: '2px solid #374151',
      }}>
        <div style={{
          width: 12,
          height: 12,
          borderRadius: '50%',
          border: '2px solid #9CA3AF',
          background: isOn ? 'var(--primary)' : '#111',
          boxShadow: isOn ? '0 0 8px var(--primary)' : 'none',
          transition: 'all 0.2s',
        }} />
      </div>
    );
  }

  // Telegraph key
  if (def.variant === 'telegraph') {
    return (
      <div onClick={onToggle} style={{
        width: 52,
        height: 32,
        cursor: 'pointer',
        position: 'relative',
      }}>
        <div style={{
          width: 52,
          height: 8,
          background: '#8B7355',
          borderRadius: 2,
          position: 'absolute',
          bottom: 0,
        }} />
        <div style={{
          width: 40,
          height: 6,
          background: '#4B5563',
          borderRadius: 3,
          position: 'absolute',
          bottom: isOn ? 8 : 14,
          left: 6,
          transition: 'bottom 0.1s',
          boxShadow: '0 2px 4px rgba(0,0,0,0.3)',
        }}>
          <div style={{
            width: 16,
            height: 10,
            background: '#1F2937',
            borderRadius: 3,
            position: 'absolute',
            right: -4,
            top: -6,
          }} />
        </div>
      </div>
    );
  }

  // Gashapon handle
  if (def.variant === 'gashapon') {
    return (
      <div onClick={onToggle} style={{
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}>
        <div style={{
          width: 24,
          height: 24,
          borderRadius: '50%',
          background: isOn ? '#EF4444' : '#FCA5A5',
          border: '3px solid #DC2626',
          transform: isOn ? 'rotate(360deg)' : 'rotate(0deg)',
          transition: 'transform 0.5s',
        }} />
        <div style={{
          width: 6,
          height: 16,
          background: '#9CA3AF',
          borderRadius: 2,
        }} />
      </div>
    );
  }

  // Pachinko handle
  if (def.variant === 'pachinko') {
    return (
      <div onClick={onToggle} style={{
        width: 40,
        height: 40,
        borderRadius: '50%',
        background: 'conic-gradient(#C0C0C0, #808080, #C0C0C0)',
        border: '3px solid #666',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transform: isOn ? 'rotate(90deg)' : 'rotate(0deg)',
        transition: 'transform 0.3s',
      }}>
        <div style={{ width: 8, height: 8, borderRadius: '50%', background: isOn ? 'var(--primary)' : '#444' }} />
      </div>
    );
  }

  // Slot lever
  if (def.variant === 'slot') {
    return (
      <div onClick={onToggle} style={{
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}>
        <div style={{
          width: 20,
          height: 20,
          borderRadius: '50%',
          background: isOn ? '#DC2626' : '#EF4444',
          border: '2px solid #991B1B',
        }} />
        <div style={{
          width: 6,
          height: 30,
          background: '#9CA3AF',
          borderRadius: 2,
          transform: isOn ? 'scaleY(0.7)' : 'scaleY(1)',
          transformOrigin: 'top',
          transition: 'transform 0.2s',
        }} />
        <div style={{ width: 16, height: 6, background: '#4B5563', borderRadius: 2 }} />
      </div>
    );
  }

  // THE LAST SWITCH (#100) — special large lever
  if (def.variant === 'last') {
    return (
      <div onClick={onToggle} style={{
        width: 64,
        height: 64,
        borderRadius: 8,
        background: isOn ? 'linear-gradient(135deg, #1F61F7, #6366F1)' : 'linear-gradient(135deg, #374151, #1F2937)',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: isOn ? '0 0 30px rgba(31,97,247,0.6), 0 0 60px rgba(99,102,241,0.3)' : '0 4px 12px rgba(0,0,0,0.3)',
        transition: 'all 0.3s',
        border: `2px solid ${isOn ? 'var(--primary)' : '#4B5563'}`,
        position: 'relative',
      }}>
        <div style={{
          width: 8,
          height: 32,
          background: isOn ? '#fff' : '#9CA3AF',
          borderRadius: 4,
          transformOrigin: 'bottom center',
          transform: isOn ? 'rotate(30deg)' : 'rotate(-30deg)',
          transition: 'transform 0.3s',
          boxShadow: '0 0 8px rgba(0,0,0,0.3)',
        }}>
          <div style={{
            width: 16,
            height: 16,
            borderRadius: '50%',
            background: isOn ? '#FF5C24' : '#6B7280',
            position: 'absolute',
            top: -8,
            left: -4,
            boxShadow: isOn ? '0 0 12px rgba(255,92,36,0.6)' : 'none',
          }} />
        </div>
      </div>
    );
  }

  // Default
  return (
    <div onClick={onToggle} style={{
      width: 48,
      height: 48,
      borderRadius: 8,
      background: isOn ? 'var(--primary)' : '#555',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      transition: 'all 0.2s',
      boxShadow: isOn ? '0 0 12px rgba(31,97,247,0.4)' : '0 2px 6px rgba(0,0,0,0.3)',
    }}>
      <div style={{ color: '#fff', fontSize: 16 }}>⚡</div>
    </div>
  );
}
