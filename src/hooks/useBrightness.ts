import { useState, useCallback, useEffect } from 'react';

export function useBrightness() {
  const [switchStates, setSwitchStates] = useState<boolean[]>(new Array(100).fill(false));

  const onCount = switchStates.filter(Boolean).length;
  const brightness = 1 - (onCount / 100);

  useEffect(() => {
    document.documentElement.style.setProperty('--brightness', String(brightness));
  }, [brightness]);

  const toggle = useCallback((index: number) => {
    setSwitchStates(prev => {
      const next = [...prev];
      next[index] = !next[index];
      return next;
    });
  }, []);

  const setSwitch = useCallback((index: number, value: boolean) => {
    setSwitchStates(prev => {
      const next = [...prev];
      next[index] = value;
      return next;
    });
  }, []);

  const resetAll = useCallback(() => {
    setSwitchStates(new Array(100).fill(false));
  }, []);

  const resetWave = useCallback(() => {
    return new Promise<void>((resolve) => {
      let i = 0;
      const interval = setInterval(() => {
        if (i >= 100) {
          clearInterval(interval);
          resolve();
          return;
        }
        setSwitchStates(prev => {
          const next = [...prev];
          next[i] = false;
          return next;
        });
        i++;
      }, 30);
    });
  }, []);

  return { switchStates, onCount, brightness, toggle, setSwitch, resetAll, resetWave };
}
