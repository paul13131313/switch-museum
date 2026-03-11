import { useState, useEffect, useCallback } from 'react';
import { useBrightness } from './hooks/useBrightness';
import { useSound } from './hooks/useSound';
import { SWITCHES } from './data/switches';
import Sidebar from './components/Sidebar';
import MobileHeader from './components/MobileHeader';
import SwitchGrid from './components/SwitchGrid';
import EasterEgg from './components/EasterEgg';

export default function App() {
  const { switchStates, onCount, brightness, toggle, resetAll, resetWave } = useBrightness();
  const { muted, play, toggleMute } = useSound();
  const [isMobile, setIsMobile] = useState(false);
  const [showEasterEgg, setShowEasterEgg] = useState(false);
  const [resetting, setResetting] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  // Easter egg trigger
  useEffect(() => {
    if (onCount === 100 && !resetting) {
      setShowEasterEgg(true);
    }
  }, [onCount, resetting]);

  const handleToggle = useCallback((index: number) => {
    const willBeOn = !switchStates[index];
    play(SWITCHES[index].category, willBeOn);
    toggle(index);
  }, [switchStates, toggle, play]);

  const handleReset = useCallback(() => {
    setShowEasterEgg(false);
    resetAll();
  }, [resetAll]);

  const handleEasterEggReset = useCallback(async () => {
    setShowEasterEgg(false);
    setResetting(true);
    await resetWave();
    setResetting(false);
  }, [resetWave]);

  return (
    <div style={{ minHeight: '100vh' }}>
      {/* Easter Egg */}
      <EasterEgg show={showEasterEgg} onReset={handleEasterEggReset} />

      {isMobile ? (
        <>
          <MobileHeader
            onCount={onCount}
            muted={muted}
            onReset={handleReset}
            onToggleMute={toggleMute}
          />
          <SwitchGrid
            switchStates={switchStates}
            brightness={brightness}
            onToggle={handleToggle}
          />
        </>
      ) : (
        <>
          <Sidebar
            onCount={onCount}
            brightness={brightness}
            muted={muted}
            onReset={handleReset}
            onToggleMute={toggleMute}
          />
          <div style={{ marginLeft: 220 }}>
            <SwitchGrid
              switchStates={switchStates}
              brightness={brightness}
              onToggle={handleToggle}
            />
          </div>
        </>
      )}
    </div>
  );
}
