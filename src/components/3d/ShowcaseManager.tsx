'use client';

import { useEffect } from 'react';
import { useShowcaseStore } from '@/store/showcaseStore';
import { useUniverseStore } from '@/store/universeStore';
import { mockUniverseData } from '@/core/mockData';

/**
 * ShowcaseManager
 * 
 * Orchestrates the "Living Universe" idle behavior and guided tours.
 * Logic:
 * - Monitors user input to track idle time.
 * - Triggers Autopilot mode after 120 seconds of inactivity.
 * - Cycles through cinematic landmarks during Autopilot/Tour modes.
 */
// High-fidelity cinematic landmarks for the showcase tour
const TOUR_LANDMARKS = ['sol', 'earth', 'mars', 'saturn', 'sagittarius-a', 'crab-pulsar'];

export function ShowcaseManager() {
  const { 
    incrementIdleTime, 
    resetIdleTime, 
    idleTime, 
    isAutopilot, 
    toggleAutopilot, 
    isTouring, 
    nextTourStep, 
    currentStepIdx 
  } = useShowcaseStore();
  
  const setCurrentFocus = useUniverseStore((state) => state.setCurrentFocus);

  /**
   * Idle Tracking Logic
   */
  useEffect(() => {
    const handleInteraction = () => {
      resetIdleTime();
      if (isAutopilot && !isTouring) {
        toggleAutopilot(false);
      }
    };

    window.addEventListener('mousemove', handleInteraction);
    window.addEventListener('mousedown', handleInteraction);
    window.addEventListener('keydown', handleInteraction);
    window.addEventListener('touchstart', handleInteraction);
    window.addEventListener('wheel', handleInteraction);

    const interval = setInterval(() => {
      incrementIdleTime(1);
    }, 1000);

    return () => {
      window.removeEventListener('mousemove', handleInteraction);
      window.removeEventListener('mousedown', handleInteraction);
      window.removeEventListener('keydown', handleInteraction);
      window.removeEventListener('touchstart', handleInteraction);
      window.removeEventListener('wheel', handleInteraction);
      clearInterval(interval);
    };
  }, [isAutopilot, isTouring, resetIdleTime, toggleAutopilot, incrementIdleTime]);

  /**
   * Auto-trigger Autopilot on idle (120 seconds)
   */
  useEffect(() => {
    if (idleTime >= 120 && !isAutopilot) {
      console.log('[ShowcaseManager] System idle. Activating cinematic autopilot.');
      toggleAutopilot(true);
    }
  }, [idleTime, isAutopilot, toggleAutopilot]);

  /**
   * Tour / Autopilot Navigation Loop
   */
  useEffect(() => {
    let timer: NodeJS.Timeout;
    
    if (isAutopilot) {
      const triggerNext = () => {
        // Use getState to avoid dependency tracking of currentStepIdx
        const state = useShowcaseStore.getState();
        const nextIdx = (state.currentStepIdx + 1) % TOUR_LANDMARKS.length;
        const targetId = TOUR_LANDMARKS[nextIdx];
        const landmark = mockUniverseData.find(d => d.id === targetId);
        
        if (landmark) {
          setCurrentFocus(landmark);
          state.nextTourStep();
        }
      };

      // Initial jump if idle just reached 120
      if (idleTime === 120) {
        triggerNext();
      }

      timer = setInterval(triggerNext, 20000); // 20 seconds of observation per landmark
    }

    return () => {
      if (timer) clearInterval(timer);
    };
  }, [isAutopilot, setCurrentFocus, idleTime]); // idleTime used only for the 120 check

  return null;
}
