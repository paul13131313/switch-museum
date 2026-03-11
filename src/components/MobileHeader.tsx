interface Props {
  onCount: number;
  muted: boolean;
  onReset: () => void;
  onToggleMute: () => void;
}

export default function MobileHeader({ onCount, muted, onReset, onToggleMute }: Props) {
  const progressPercent = (onCount / 100) * 100;

  return (
    <div style={{
      position: 'sticky',
      top: 0,
      left: 0,
      right: 0,
      height: 56,
      background: `color-mix(in srgb, #E5E5E5 calc(var(--brightness) * 100%), #1A1A1A)`,
      borderBottom: '1px solid rgba(128,128,128,0.2)',
      display: 'flex',
      alignItems: 'center',
      padding: '0 16px',
      gap: 12,
      zIndex: 10,
      transition: 'background 0.5s',
    }}>
      {/* Title */}
      <div style={{
        fontFamily: 'Inter, sans-serif',
        fontWeight: 800,
        fontSize: 14,
        color: `color-mix(in srgb, #1A1A1A calc(var(--brightness) * 100%), #555)`,
        opacity: Math.max(0.3, 1),
      }}>
        SWITCH MUSEUM
      </div>

      {/* Counter */}
      <div style={{
        fontFamily: 'Inter, sans-serif',
        fontWeight: 900,
        fontSize: 18,
      }}>
        <span style={{ color: 'var(--accent)' }}>{onCount}</span>
        <span style={{ color: '#888', fontSize: 12, fontWeight: 500 }}>/100</span>
      </div>

      {/* Progress bar (horizontal) */}
      <div style={{
        flex: 1,
        height: 6,
        background: 'rgba(128,128,128,0.15)',
        borderRadius: 3,
        overflow: 'hidden',
      }}>
        <div style={{
          width: `${progressPercent}%`,
          height: '100%',
          background: 'var(--accent)',
          borderRadius: 3,
          transition: 'width 0.3s ease',
        }} />
      </div>

      {/* Buttons */}
      <button onClick={onToggleMute} style={{
        background: 'transparent',
        border: 'none',
        cursor: 'pointer',
        fontSize: 16,
        padding: 4,
      }}>
        {muted ? '🔇' : '🔊'}
      </button>
      <button onClick={onReset} style={{
        fontFamily: 'Inter, sans-serif',
        fontWeight: 600,
        fontSize: 10,
        padding: '4px 10px',
        borderRadius: 4,
        border: '1.5px solid var(--primary)',
        background: 'transparent',
        color: 'var(--primary)',
        cursor: 'pointer',
      }}>
        RESET
      </button>
    </div>
  );
}
