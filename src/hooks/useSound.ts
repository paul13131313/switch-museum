import { useState, useCallback } from 'react';
import { playSwitchSound } from '../utils/sounds';
import type { SwitchCategory } from '../data/switches';

export function useSound() {
  const [muted, setMuted] = useState(false);

  const play = useCallback((category: SwitchCategory, isOn: boolean) => {
    if (!muted) {
      playSwitchSound(category, isOn);
    }
  }, [muted]);

  const toggleMute = useCallback(() => {
    setMuted(prev => !prev);
  }, []);

  return { muted, play, toggleMute };
}
