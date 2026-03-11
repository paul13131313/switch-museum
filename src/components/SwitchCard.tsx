import type { SwitchDef } from '../data/switches';
import ToggleSwitch from './switches/ToggleSwitch';
import RockerSwitch from './switches/RockerSwitch';
import PushButton from './switches/PushButton';
import SliderSwitch from './switches/SliderSwitch';
import DialSwitch from './switches/DialSwitch';
import PullSwitch from './switches/PullSwitch';
import KeySwitch from './switches/KeySwitch';
import TouchSwitch from './switches/TouchSwitch';
import NaturalSwitch from './switches/NaturalSwitch';
import SpecialSwitch from './switches/SpecialSwitch';

interface Props {
  def: SwitchDef;
  isOn: boolean;
  brightness: number;
  onToggle: () => void;
}

function renderSwitch(def: SwitchDef, isOn: boolean, onToggle: () => void) {
  switch (def.category) {
    case 'toggle':  return <ToggleSwitch def={def} isOn={isOn} onToggle={onToggle} />;
    case 'rocker':  return <RockerSwitch def={def} isOn={isOn} onToggle={onToggle} />;
    case 'push':    return <PushButton def={def} isOn={isOn} onToggle={onToggle} />;
    case 'slider':  return <SliderSwitch def={def} isOn={isOn} onToggle={onToggle} />;
    case 'dial':    return <DialSwitch def={def} isOn={isOn} onToggle={onToggle} />;
    case 'pull':    return <PullSwitch def={def} isOn={isOn} onToggle={onToggle} />;
    case 'key':     return <KeySwitch def={def} isOn={isOn} onToggle={onToggle} />;
    case 'touch':   return <TouchSwitch def={def} isOn={isOn} onToggle={onToggle} />;
    case 'natural': return <NaturalSwitch def={def} isOn={isOn} onToggle={onToggle} />;
    case 'special': return <SpecialSwitch def={def} isOn={isOn} onToggle={onToggle} />;
  }
}

export default function SwitchCard({ def, isOn, brightness, onToggle }: Props) {
  const glowIntensity = isOn ? 0.3 + (1 - brightness) * 0.5 : 0;
  const isLast = def.id === 100;

  return (
    <div
      style={{
        aspectRatio: '1',
        borderRadius: 12,
        background: `color-mix(in srgb, #FFFFFF calc(var(--brightness) * 100%), #2A2A2A)`,
        boxShadow: isOn
          ? `0 0 ${(1 - brightness) * 30}px rgba(31, 97, 247, ${glowIntensity})`
          : brightness > 0.5
            ? '0 2px 8px rgba(0,0,0,0.06)'
            : 'none',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
        padding: 8,
        transition: 'all 0.3s ease',
        cursor: 'default',
        position: 'relative',
        overflow: 'hidden',
        ...(isLast ? { gridColumn: 'span 2', gridRow: 'span 2' } : {}),
      }}
      className="switch-card"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {renderSwitch(def, isOn, onToggle)}
      </div>
      <div style={{
        fontSize: 10,
        fontFamily: 'Noto Sans JP, sans-serif',
        color: `color-mix(in srgb, #888888 calc(var(--brightness) * 100%), #444444)`,
        textAlign: 'center',
        lineHeight: 1.2,
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        width: '100%',
      }}>
        #{def.id} {def.name}
      </div>
    </div>
  );
}
