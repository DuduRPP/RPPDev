import * as React from 'react';
import { MotionConfig, motion, useScroll } from 'motion/react';
import { useMotionAllowed } from '@/lib/use-motion-allowed';

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const motionAllowed = useMotionAllowed();
  const [atTop, setAtTop] = React.useState(true);
  const [ratio, setRatio] = React.useState(0);

  React.useEffect(() => {
    const update = () => {
      const y = window.scrollY;
      setAtTop(y <= 1);
      const max = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      setRatio(max > 0 ? Math.min(1, Math.max(0, y / max)) : 0);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  if (!motionAllowed) {
    return (
      <div
        aria-hidden="true"
        data-scroll-progress
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-[var(--accent)]"
        style={{ transform: `scaleX(${atTop ? 0 : ratio})` }}
      />
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        aria-hidden="true"
        data-scroll-progress
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-[var(--accent)]"
        style={{ scaleX: atTop ? 0 : scrollYProgress }}
      />
    </MotionConfig>
  );
}
