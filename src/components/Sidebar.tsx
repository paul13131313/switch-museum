interface Props {
  onCount: number;
  brightness: number;
  muted: boolean;
  onReset: () => void;
  onToggleMute: () => void;
}

export default function Sidebar({ onCount, brightness, muted, onReset, onToggleMute }: Props) {
  const titleOpacity = Math.max(0.3, brightness);
  const progressPercent = (onCount / 100) * 100;

  return (
    <div style={{
      width: 220,
      height: '100vh',
      position: 'fixed',
      left: 0,
      top: 0,
      background: `color-mix(in srgb, #E5E5E5 calc(var(--brightness) * 100%), #1A1A1A)`,
      borderRight: '1px solid rgba(128,128,128,0.2)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '32px 16px',
      gap: 24,
      zIndex: 10,
      transition: 'background 0.5s',
    }}>
      {/* Title */}
      <div style={{
        fontFamily: 'Inter, sans-serif',
        fontWeight: 800,
        fontSize: 20,
        letterSpacing: '-0.02em',
        opacity: titleOpacity,
        transition: 'opacity 0.5s',
        color: `color-mix(in srgb, #1A1A1A calc(var(--brightness) * 100%), #555)`,
        textAlign: 'center',
        lineHeight: 1.2,
      }}>
        SWITCH<br />MUSEUM
      </div>

      {/* Counter */}
      <div style={{
        fontFamily: 'Inter, sans-serif',
        fontWeight: 900,
        fontSize: 36,
        lineHeight: 1,
        textAlign: 'center',
      }}>
        <span style={{ color: 'var(--accent)' }}>{onCount}</span>
        <span style={{ color: '#888', fontSize: 18, fontWeight: 500 }}> / 100</span>
      </div>

      {/* Progress bar (vertical) */}
      <div style={{
        width: 12,
        flex: 1,
        maxHeight: 300,
        background: 'rgba(128,128,128,0.15)',
        borderRadius: 6,
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: `${progressPercent}%`,
          background: 'var(--accent)',
          borderRadius: 6,
          transition: 'height 0.3s ease',
          boxShadow: onCount > 0 ? '0 0 8px rgba(255,92,36,0.4)' : 'none',
        }} />
      </div>

      {/* Reset button */}
      <button
        onClick={onReset}
        style={{
          fontFamily: 'Inter, sans-serif',
          fontWeight: 600,
          fontSize: 12,
          padding: '8px 20px',
          borderRadius: 6,
          border: '2px solid var(--primary)',
          background: 'transparent',
          color: 'var(--primary)',
          cursor: 'pointer',
          transition: 'all 0.2s',
          letterSpacing: '0.05em',
        }}
      >
        RESET ALL
      </button>

      {/* Mute button */}
      <button
        onClick={onToggleMute}
        style={{
          background: 'transparent',
          border: 'none',
          cursor: 'pointer',
          fontSize: 20,
          padding: 8,
          opacity: 0.7,
          transition: 'opacity 0.2s',
        }}
      >
        {muted ? '🔇' : '🔊'}
      </button>
    </div>
  );
}
