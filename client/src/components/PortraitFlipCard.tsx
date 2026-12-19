import * as React from 'react';
import { Pause, Play } from 'lucide-react';
import { MotionConfig, motion } from 'motion/react';
import { BorderBeam } from '@/components/ui/border-beam';
import { useMotionAllowed } from '@/lib/use-motion-allowed';
import type { PortraitMode } from '@/content/site-config';

type CardSide = 'photo' | 'avatar';

interface PortraitFlipCardProps {
  basePrefix: string;
  defaultSide: PortraitMode;
  photoSrc: string | null;
  photoWidth: number;
  photoHeight: number;
  avatarPosterSrc: string;
  avatarGifSrc: string;
  avatarWidth: number;
  avatarHeight: number;
  caption: string;
  copy: {
    placeholderTitle: string;
    photoAlt: string;
    avatarAlt: string;
    flipToAvatar: string;
    flipToPhoto: string;
    pauseLabel: string;
    playLabel: string;
  };
}

const SWIPE_THRESHOLD_PX = 40;
const DRAG_MAX_PX = 110;
const SHUFFLE_DURATION_MS = 430;
const Z_SWAP_DELAY_MS = 160;

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/**
 * Interactive 2-card swipe/shuffle deck switching between the portrait and coding avatar.
 * Renders the active card flat with zero GIF fetches when reduced motion is active.
 */
export function PortraitFlipCard({
  basePrefix,
  defaultSide,
  photoSrc,
  photoWidth,
  photoHeight,
  avatarPosterSrc,
  avatarGifSrc,
  avatarWidth,
  avatarHeight,
  caption,
  copy,
}: PortraitFlipCardProps) {
  const motionAllowed = useMotionAllowed();
  const initialIsAvatar = defaultSide === 'coding-avatar';

  const [isAvatar, setIsAvatar] = React.useState(initialIsAvatar);
  const [topCardKey, setTopCardKey] = React.useState<CardSide>(initialIsAvatar ? 'avatar' : 'photo');
  const [shuffleCount, setShuffleCount] = React.useState(0);
  const [isShuffling, setIsShuffling] = React.useState(false);
  const [swipeDir, setSwipeDir] = React.useState<1 | -1>(-1);
  const [dragX, setDragX] = React.useState(0);
  const [userPaused, setUserPaused] = React.useState(false);
  const [gifFailed, setGifFailed] = React.useState(false);
  const [isHovered, setIsHovered] = React.useState(false);

  const pointerSwipeRef = React.useRef<{ pointerId: number; startX: number } | null>(null);
  const touchStartXRef = React.useRef<number | null>(null);
  const suppressNextClickRef = React.useRef(false);
  const suppressClearTimerRef = React.useRef<number | null>(null);

  const resolvedPoster = `${basePrefix}${avatarPosterSrc}`;
  const resolvedGif = `${basePrefix}${avatarGifSrc}`;
  const resolvedPhoto = photoSrc ? `${basePrefix}${photoSrc}` : null;

  // Lazy-load 4.9 MB GIF only after hydration when avatar card is on top, unpaused, and motion is allowed.
  const shouldPlayGif = Boolean(isAvatar && motionAllowed && !userPaused && !gifFailed);
  const avatarImageSrc = shouldPlayGif ? resolvedGif : resolvedPoster;

  React.useEffect(() => {
    const activeSide: CardSide = isAvatar ? 'avatar' : 'photo';
    if (!motionAllowed || shuffleCount === 0) {
      setTopCardKey(activeSide);
      setIsShuffling(false);
      return;
    }

    setIsShuffling(true);
    const zTimer = window.setTimeout(() => {
      setTopCardKey(activeSide);
    }, Z_SWAP_DELAY_MS);
    const endTimer = window.setTimeout(() => {
      setIsShuffling(false);
    }, SHUFFLE_DURATION_MS);

    return () => {
      window.clearTimeout(zTimer);
      window.clearTimeout(endTimer);
    };
  }, [isAvatar, motionAllowed, shuffleCount]);

  React.useEffect(() => {
    return () => {
      if (suppressClearTimerRef.current !== null) {
        window.clearTimeout(suppressClearTimerRef.current);
      }
    };
  }, []);

  const markClickSuppressed = React.useCallback(() => {
    suppressNextClickRef.current = true;
    if (suppressClearTimerRef.current !== null) {
      window.clearTimeout(suppressClearTimerRef.current);
    }
    suppressClearTimerRef.current = window.setTimeout(() => {
      suppressNextClickRef.current = false;
      suppressClearTimerRef.current = null;
    }, 320);
  }, []);

  const triggerShuffle = React.useCallback(
    (direction: 1 | -1 = -1) => {
      setSwipeDir(direction);
      setDragX(0);
      setIsAvatar((prev) => !prev);
      setShuffleCount((prev) => prev + 1);
    },
    [],
  );

  const togglePause = React.useCallback((event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    setUserPaused((prev) => !prev);
  }, []);

  const handleSurfaceClick = () => {
    if (suppressNextClickRef.current) {
      suppressNextClickRef.current = false;
      return;
    }
    triggerShuffle(-1);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      triggerShuffle(-1);
    }
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'touch' || event.button !== 0) return;
    pointerSwipeRef.current = { pointerId: event.pointerId, startX: event.clientX };
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const activePointer = pointerSwipeRef.current;
    if (!activePointer || activePointer.pointerId !== event.pointerId) return;
    const deltaX = event.clientX - activePointer.startX;
    if (Math.abs(deltaX) > 6) {
      if (!event.currentTarget.hasPointerCapture?.(event.pointerId)) {
        event.currentTarget.setPointerCapture?.(event.pointerId);
      }
      if (motionAllowed) {
        setDragX(clamp(deltaX, -DRAG_MAX_PX, DRAG_MAX_PX));
      }
    }
  };

  const finishPointerDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    const activePointer = pointerSwipeRef.current;
    if (!activePointer || activePointer.pointerId !== event.pointerId) return;
    pointerSwipeRef.current = null;
    if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
      event.currentTarget.releasePointerCapture?.(event.pointerId);
    }

    const deltaX = event.clientX - activePointer.startX;
    if (Math.abs(deltaX) >= SWIPE_THRESHOLD_PX) {
      markClickSuppressed();
      triggerShuffle(deltaX < 0 ? -1 : 1);
      return;
    }
    setDragX(0);
  };

  const cancelPointerDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    if (pointerSwipeRef.current?.pointerId !== event.pointerId) return;
    pointerSwipeRef.current = null;
    setDragX(0);
  };

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    const startX = touchStartXRef.current;
    touchStartXRef.current = null;
    if (startX === null) return;
    const endX = event.changedTouches[0]?.clientX ?? startX;
    const deltaX = endX - startX;
    if (Math.abs(deltaX) >= SWIPE_THRESHOLD_PX) {
      markClickSuppressed();
      triggerShuffle(deltaX < 0 ? -1 : 1);
    }
  };

  const flipAriaLabel = isAvatar ? copy.flipToPhoto : copy.flipToAvatar;
  const isDragging = motionAllowed && dragX !== 0;
  const rearX = isAvatar ? -13 : 13;
  const rearRotate = isAvatar ? -4.5 : 4.5;

  const getCardMotion = (side: CardSide) => {
    const isCardActive = side === 'avatar' ? isAvatar : !isAvatar;
    if (!motionAllowed) {
      return { animate: undefined, transition: { duration: 0 } };
    }
    if (isDragging) {
      return {
        animate: isCardActive
          ? { x: dragX, y: Math.abs(dragX) * 0.04, rotate: dragX * 0.05, scale: 1 }
          : { x: rearX * 0.65, y: 5, rotate: rearRotate * 0.65, scale: 0.97 },
        transition: { duration: 0.06, ease: 'linear' as const },
      };
    }
    if (isShuffling) {
      return {
        animate: isCardActive
          ? {
              x: [null, -swipeDir * 30, 0],
              y: [null, -2, 0],
              rotate: [null, -swipeDir * 2.5, 0],
              scale: [null, 0.99, 1],
            }
          : {
              x: [null, swipeDir * 108, rearX],
              y: [null, -8, 8],
              rotate: [null, swipeDir * 7, rearRotate],
              scale: [null, 0.97, 0.96],
            },
        transition: {
          duration: 0.42,
          times: [0, 0.42, 1],
          ease: [0.22, 1, 0.36, 1] as const,
        },
      };
    }
    return {
      animate: isCardActive
        ? { x: 0, y: 0, rotate: 0, scale: 1 }
        : { x: rearX, y: 8, rotate: rearRotate, scale: 0.96 },
      transition: { type: 'spring' as const, stiffness: 320, damping: 28 },
    };
  };

  const photoMotion = getCardMotion('photo');
  const avatarMotion = getCardMotion('avatar');

  return (
    <MotionConfig reducedMotion="user">
      <div
        data-portrait-flip-card
        data-side={isAvatar ? 'avatar' : 'photo'}
        className="flex flex-col items-center"
      >
        <div className="relative h-[276px] w-[224px] select-none md:h-[340px] md:w-[280px]">
          <div
            role="button"
            tabIndex={0}
            aria-label={flipAriaLabel}
            aria-pressed={isAvatar}
            data-portrait-surface
            style={{ touchAction: 'pan-y' }}
            onClick={handleSurfaceClick}
            onKeyDown={handleKeyDown}
            onPointerEnter={(event) => {
              if (event.pointerType !== 'touch') setIsHovered(true);
            }}
            onPointerLeave={(event) => {
              setIsHovered(false);
              cancelPointerDrag(event);
            }}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={finishPointerDrag}
            onPointerCancel={cancelPointerDrag}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="relative h-full w-full cursor-pointer rounded-[22px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
          >
            {/* Card 1 · Portrait Photo / Placeholder */}
            <motion.div
              data-portrait-card="photo"
              data-active={String(!isAvatar)}
              aria-hidden={isAvatar}
              initial={false}
              animate={photoMotion.animate}
              transition={photoMotion.transition}
              style={{
                zIndex: topCardKey === 'photo' ? 20 : 10,
                display: !motionAllowed && isAvatar ? 'none' : 'flex',
                transform: !motionAllowed ? 'none' : undefined,
              }}
              className={`absolute inset-0 overflow-hidden rounded-[22px] border bg-[var(--bg-card)] p-2 shadow-sm transition-colors ${
                !isAvatar ? 'border-[var(--accent-border)]' : 'border-[var(--border-default)]'
              }`}
            >
              <BorderBeam active={Boolean(motionAllowed && !isAvatar && isHovered)} size={96} duration={5.5} />

              {resolvedPhoto ? (
                <img
                  src={resolvedPhoto}
                  alt={copy.photoAlt}
                  width={photoWidth}
                  height={photoHeight}
                  draggable={false}
                  className="h-full w-full rounded-[14px] object-cover"
                />
              ) : (
                <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-[14px] border border-[var(--border-grid)] bg-[var(--bg-subtle)]">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 264 324"
                    fill="none"
                    className="h-full w-full"
                  >
                    <g stroke="var(--border-grid)" strokeWidth="1" opacity="0.8">
                      <line x1="66" y1="0" x2="66" y2="324" />
                      <line x1="198" y1="0" x2="198" y2="324" />
                      <line x1="0" y1="88" x2="264" y2="88" />
                      <line x1="0" y1="236" x2="264" y2="236" />
                    </g>
                    <circle
                      cx="132"
                      cy="132"
                      r="86"
                      fill="var(--bg-card)"
                      fillOpacity="0.6"
                      stroke="var(--border-default)"
                      strokeWidth="1.25"
                    />
                    <circle
                      cx="132"
                      cy="122"
                      r="40"
                      fill="var(--border-default)"
                    />
                    <path
                      d="M52 294C56 232 90 198 132 198C174 198 208 232 212 294"
                      fill="var(--border-default)"
                    />
                  </svg>
                  <span className="sr-only">{copy.placeholderTitle}</span>
                </div>
              )}
            </motion.div>

            {/* Card 2 · Coding Avatar (poster PNG by default / paused / reduced motion; lazy GIF when active) */}
            <motion.div
              data-portrait-card="avatar"
              data-active={String(isAvatar)}
              aria-hidden={!isAvatar}
              initial={false}
              animate={avatarMotion.animate}
              transition={avatarMotion.transition}
              style={{
                zIndex: topCardKey === 'avatar' ? 20 : 10,
                display: !motionAllowed && !isAvatar ? 'none' : 'flex',
                transform: !motionAllowed ? 'none' : undefined,
              }}
              className={`absolute inset-0 overflow-hidden rounded-[22px] border bg-[var(--bg-card)] p-2 shadow-sm transition-colors ${
                isAvatar ? 'border-[var(--accent-border)]' : 'border-[var(--border-default)]'
              }`}
            >
              <BorderBeam active={Boolean(motionAllowed && isAvatar && isHovered)} size={96} duration={5.5} />

              <div data-avatar-stage className="avatar-card-stage h-full w-full overflow-hidden rounded-[14px] border border-[var(--border-grid)]">
                <img
                  data-avatar-image
                  src={avatarImageSrc}
                  data-poster-src={resolvedPoster}
                  data-gif-src={resolvedGif}
                  alt={copy.avatarAlt}
                  width={avatarWidth}
                  height={avatarHeight}
                  draggable={false}
                  onError={() => {
                    if (shouldPlayGif) setGifFailed(true);
                  }}
                  className="h-full w-full object-contain object-center px-1.5 pt-1.5 pb-8 md:pt-2 md:pb-6"
                />
              </div>
            </motion.div>
          </div>

          {/* Floating circular icon-only Pause/Play control outside role="button" surface */}
          {isAvatar && motionAllowed && (
            <button
              type="button"
              data-avatar-pause
              onClick={togglePause}
              aria-label={userPaused ? copy.playLabel : copy.pauseLabel}
              aria-pressed={userPaused}
              className="js-only absolute bottom-3.5 right-3.5 z-30 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[var(--border-default)] bg-[var(--bg-card-glass)] text-[var(--text-primary)] shadow-sm backdrop-blur-xs transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              {userPaused ? (
                <Play className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Pause className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          )}
        </div>

        <p className="mt-3 text-center font-mono text-[10px] tracking-[0.02em] text-[var(--text-muted)] tabular-nums">
          {caption}
        </p>
      </div>
    </MotionConfig>
  );
}
