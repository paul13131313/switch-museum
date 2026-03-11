import { SWITCHES } from '../data/switches';
import SwitchCard from './SwitchCard';

interface Props {
  switchStates: boolean[];
  brightness: number;
  onToggle: (index: number) => void;
}

export default function SwitchGrid({ switchStates, brightness, onToggle }: Props) {
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))',
      gap: 12,
      padding: '24px',
      width: '100%',
    }}>
      {SWITCHES.map((sw, i) => (
        <SwitchCard
          key={sw.id}
          def={sw}
          isOn={switchStates[i]}
          brightness={brightness}
          onToggle={() => onToggle(i)}
        />
      ))}
    </div>
  );
}
