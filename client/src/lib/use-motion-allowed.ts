import * as React from 'react';
import { useReducedMotion } from 'motion/react';

/**
 * SSR-safe motion guard: stays false during SSR and initial client hydration so
 * React 19 never mismatches styles when useReducedMotion() changes from null to false.
 */
export function useMotionAllowed(): boolean {
  const prefersReduced = useReducedMotion();
  const [hydrated, setHydrated] = React.useState(false);

  React.useEffect(() => {
    setHydrated(true);
  }, []);

  return hydrated && prefersReduced === false;
}
