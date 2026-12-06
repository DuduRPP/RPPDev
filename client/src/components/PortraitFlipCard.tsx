import * as React from 'react';
import { ArrowLeftRight, Pause, Play, RotateCw, User } from 'lucide-react';
import { MotionConfig, motion, useReducedMotion } from 'motion/react';
import { BorderBeam } from '@/components/ui/border-beam';
import type { PortraitMode } from '@/content/site-config';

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
    photoBadge: string;
    avatarBadge: string;
    placeholderTitle: string;
    placeholderHint: string;
    photoAlt: string;
    avatarAlt: string;
    flipToAvatar: string;
    flipToAvatarMobile: string;
    flipToPhoto: string;
    flipBarHint: string;
    avatarFooterLabel: string;
    pauseLabel: string;
    playLabel: string;
    pauseShort: string;
    playShort: string;
  };
}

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
  const prefersReduced = useReducedMotion();
  const [hydrated, setHydrated] = React.useState(false);
  const [isAvatar, setIsAvatar] = React.useState(defaultSide === 'coding-avatar');
  const [userPaused, setUserPaused] = React.useState(false);
  const [gifFailed, setGifFailed] = React.useState(false);
  const [isHovered, setIsHovered] = React.useState(false);
  const [tilt, setTilt] = React.useState({ rx: 0, ry: 0 });
  const touchStartX = React.useRef<number | null>(null);
  const cardSurfaceRef = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    setHydrated(true);
  }, []);

  const resolvedPoster = `${basePrefix}${avatarPosterSrc}`;
  const resolvedGif = `${basePrefix}${avatarGifSrc}`;
  const resolvedPhoto = photoSrc ? `${basePrefix}${photoSrc}` : null;

  const motionAllowed = prefersReduced === false;
  // Lazy-load 4.9 MB GIF ONLY after hydration, when avatar side is active, unpaused, and reduced motion is off.
  const shouldPlayGif = Boolean(hydrated && isAvatar && motionAllowed && !userPaused && !gifFailed);
  const avatarImageSrc = shouldPlayGif ? resolvedGif : resolvedPoster;

  const toggleFlip = React.useCallback(() => {
    setIsAvatar((prev) => !prev);
  }, []);

  const togglePause = React.useCallback(
    (event: React.MouseEvent<HTMLButtonElement>) => {
      event.stopPropagation();
      setUserPaused((prev) => !prev);
    },
    [],
  );

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!motionAllowed || event.pointerType === 'touch') return;
    const el = cardSurfaceRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-py * 12).toFixed(2)),
      ry: Number((px * 12).toFixed(2)),
    });
  };

  const resetTilt = () => {
    setIsHovered(false);
    setTilt({ rx: 0, ry: 0 });
  };

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    const startX = touchStartX.current;
    touchStartX.current = null;
    if (startX === null) return;
    const endX = event.changedTouches[0]?.clientX ?? startX;
    if (Math.abs(endX - startX) >= 40) {
      toggleFlip();
    }
  };

  const handleCardKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      toggleFlip();
    }
  };

  const flipAriaLabel = isAvatar ? copy.flipToPhoto : copy.flipToAvatar;
  const beamActive = Boolean(motionAllowed && (isHovered || isAvatar));

  return (
    <MotionConfig reducedMotion="user">
      <div
        data-portrait-flip-card
        data-side={isAvatar ? 'avatar' : 'photo'}
        className="flex flex-col items-center"
      >
        <div
          ref={cardSurfaceRef}
          className="relative h-[196px] w-[162px] select-none md:h-[300px] md:w-[244px]"
          style={{ perspective: motionAllowed ? '1000px' : undefined }}
          onPointerEnter={(event) => {
            if (event.pointerType !== 'touch') setIsHovered(true);
          }}
          onPointerLeave={resetTilt}
          onPointerMove={handlePointerMove}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Rear peeking tilted card (-3.5deg) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden rounded-[20px] border border-[var(--border-default)] bg-[#1B2432] shadow-xs transition-transform duration-300"
            style={{
              transform: isAvatar
                ? 'rotate(3deg) translate(3px, 2px)'
                : 'rotate(-3.5deg) translate(-4px, 3px)',
            }}
          >
            <img
              src={resolvedPoster}
              alt=""
              width={avatarWidth}
              height={avatarHeight}
              className="h-full w-full object-cover opacity-55"
            />
          </div>

          {/* Interactive 3D flip wrapper */}
          <motion.div
            role="button"
            tabIndex={0}
            aria-label={flipAriaLabel}
            aria-pressed={isAvatar}
            data-portrait-surface
            onClick={toggleFlip}
            onKeyDown={handleCardKeyDown}
            animate={
              motionAllowed
                ? {
                    rotateY: (isAvatar ? 180 : 0) + tilt.ry,
                    rotateX: tilt.rx,
                  }
                : { rotateX: 0, rotateY: 0 }
            }
            transition={
              motionAllowed
                ? {
                    rotateY: { type: 'spring', stiffness: 260, damping: 24 },
                    rotateX: { type: 'spring', stiffness: 220, damping: 24 },
                  }
                : { duration: 0 }
            }
            style={{
              transformStyle: motionAllowed ? 'preserve-3d' : 'flat',
            }}
            className="relative h-full w-full cursor-pointer rounded-[20px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
          >
            {/* FRONT FACE · Portrait / Placeholder */}
            <div
              data-portrait-face="front"
              style={{
                backfaceVisibility: motionAllowed ? 'hidden' : 'visible',
                display: !motionAllowed && isAvatar ? 'none' : 'flex',
              }}
              className="absolute inset-0 flex-col justify-between overflow-hidden rounded-[20px] border border-[var(--accent-border)] bg-[var(--bg-card)] p-2.5 shadow-sm md:p-3.5"
            >
              <BorderBeam active={beamActive && !isAvatar} size={88} duration={5.5} />

              {resolvedPhoto ? (
                <>
                  <img
                    src={resolvedPhoto}
                    alt={copy.photoAlt}
                    width={photoWidth}
                    height={photoHeight}
                    className="h-full w-full rounded-[13px] object-cover"
                  />
                  <span className="js-only pointer-events-none absolute right-2.5 top-2.5 hidden items-center gap-1 rounded-full bg-[#161B22]/90 px-2.5 py-1 font-mono text-[10px] font-medium text-[#FDFCFA] md:inline-flex">
                    <ArrowLeftRight className="h-3 w-3" aria-hidden="true" />
                    {copy.flipToAvatar}
                  </span>
                </>
              ) : (
                <>
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-mono text-[9px] font-medium tracking-[0.06em] text-[var(--text-muted)] md:text-[9.5px]">
                      {copy.photoBadge}
                    </span>
                    <span
                      className="h-2 w-2 rounded-full bg-[var(--accent)] md:hidden"
                      aria-hidden="true"
                    />
                    <span className="js-only hidden items-center gap-1 rounded-full bg-[var(--text-primary)] px-2.5 py-1 font-mono text-[9.5px] font-semibold text-[var(--bg-card)] md:inline-flex">
                      <ArrowLeftRight className="h-2.5 w-2.5" aria-hidden="true" />
                      {copy.flipToAvatar}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col items-center justify-center gap-2 py-1 text-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full border border-dashed border-[var(--border-strong)] bg-[var(--bg-subtle)]/75 text-[var(--text-muted)] md:h-16 md:w-16">
                      <User className="h-5 w-5 md:h-7 md:w-7" strokeWidth={1.6} aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-[11.5px] font-semibold text-[var(--text-primary)] md:text-[13px]">
                        {copy.placeholderTitle}
                      </p>
                      <p className="mt-0.5 text-[9.5px] text-[var(--text-muted)] md:hidden">
                        {copy.placeholderHint}
                      </p>
                    </div>
                  </div>

                  <div
                    data-portrait-hint-bar
                    className="hidden items-center justify-between gap-2 rounded-xl border border-[var(--border-default)] bg-[var(--bg-subtle)]/65 px-2.5 py-2 md:flex"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <img
                        src={resolvedPoster}
                        alt=""
                        width={avatarWidth}
                        height={avatarHeight}
                        className="h-5 w-6 shrink-0 rounded object-cover md:h-6 md:w-7"
                      />
                      <span className="truncate font-mono text-[9px] text-[var(--text-secondary)] md:text-[10px]">
                        {copy.flipBarHint}
                      </span>
                    </div>
                    <RotateCw
                      className="hidden h-3 w-3 shrink-0 text-[var(--accent-text-dark)] md:block"
                      aria-hidden="true"
                    />
                  </div>
                </>
              )}
            </div>

            {/* BACK FACE · Coding Avatar (poster PNG by default / paused / reduced motion; lazy GIF when playing) */}
            <div
              data-portrait-face="back"
              style={{
                backfaceVisibility: motionAllowed ? 'hidden' : 'visible',
                transform: motionAllowed ? 'rotateY(180deg)' : 'none',
                display: !motionAllowed && !isAvatar ? 'none' : 'flex',
              }}
              className="absolute inset-0 flex-col justify-between overflow-hidden rounded-[20px] border border-[var(--accent-border)] bg-[var(--bg-card)] p-2.5 shadow-sm md:p-3.5"
            >
              <BorderBeam active={beamActive && isAvatar} size={88} duration={5.5} />

              <div className="flex items-center justify-between gap-1">
                <span className="font-mono text-[9px] font-medium tracking-[0.06em] text-[var(--text-muted)] md:text-[9.5px]">
                  {copy.avatarBadge}
                </span>
                <span className="js-only hidden items-center gap-1 rounded-full bg-[var(--text-primary)] px-2.5 py-1 font-mono text-[9.5px] font-semibold text-[var(--bg-card)] md:inline-flex">
                  <ArrowLeftRight className="h-2.5 w-2.5" aria-hidden="true" />
                  {copy.flipToPhoto}
                </span>
              </div>

              <div className="relative my-1.5 flex-1 overflow-hidden rounded-xl border border-[var(--border-grid)] bg-[#1C2430]">
                <img
                  data-avatar-image
                  src={avatarImageSrc}
                  data-poster-src={resolvedPoster}
                  data-gif-src={resolvedGif}
                  alt={copy.avatarAlt}
                  width={avatarWidth}
                  height={avatarHeight}
                  onError={() => {
                    if (shouldPlayGif) setGifFailed(true);
                  }}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="hidden items-center justify-between gap-2 rounded-xl border border-[var(--border-default)] bg-[var(--bg-subtle)]/75 px-2.5 py-2 md:flex">
                <span className="truncate font-mono text-[10px] text-[var(--text-secondary)]">
                  {copy.avatarFooterLabel}
                </span>
                <span className="h-5 w-[58px] shrink-0" aria-hidden="true" />
              </div>
            </div>
          </motion.div>

          {/* Desktop pause/play sibling button outside role="button" surface to avoid nested interactive controls */}
          {isAvatar && motionAllowed && (
            <button
              type="button"
              data-avatar-pause="desktop"
              onClick={togglePause}
              aria-label={userPaused ? copy.playLabel : copy.pauseLabel}
              aria-pressed={userPaused}
              className="js-only absolute bottom-2.5 right-4 z-20 hidden min-h-[44px] min-w-[44px] items-center justify-end cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] md:inline-flex"
            >
              <span className="inline-flex items-center gap-1 rounded-md border border-[var(--accent-border)] bg-[var(--accent-subtle)] px-2 py-1 font-mono text-[10px] font-semibold text-[var(--accent-text-dark)] shadow-2xs transition-colors hover:border-[var(--accent)]">
                {userPaused ? (
                  <>
                    <Play className="h-2.5 w-2.5" aria-hidden="true" />
                    <span>{copy.playShort}</span>
                  </>
                ) : (
                  <>
                    <Pause className="h-2.5 w-2.5" aria-hidden="true" />
                    <span>{copy.pauseShort}</span>
                  </>
                )}
              </span>
            </button>
          )}
        </div>

        {/* Mobile >=44px flip & pause pill controls directly below card frame */}
        <div className="js-only mt-3.5 flex items-center justify-center gap-2 md:hidden">
          <button
            type="button"
            data-portrait-flip-btn="mobile"
            onClick={toggleFlip}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[var(--border-default)] bg-[var(--text-primary)] px-4 text-xs font-semibold text-[var(--bg-card)] shadow-xs cursor-pointer transition-opacity hover:opacity-90"
          >
            <ArrowLeftRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{isAvatar ? copy.flipToPhoto : copy.flipToAvatarMobile}</span>
          </button>

          {isAvatar && motionAllowed && (
            <button
              type="button"
              data-avatar-pause="mobile"
              onClick={togglePause}
              aria-label={userPaused ? copy.playLabel : copy.pauseLabel}
              aria-pressed={userPaused}
              className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-full border border-[var(--border-default)] bg-[var(--bg-card)] text-[var(--text-primary)] shadow-xs cursor-pointer transition-colors hover:border-[var(--border-strong)]"
            >
              {userPaused ? (
                <Play className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Pause className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          )}
        </div>

        <p className="mt-2.5 text-center font-mono text-[10px] tracking-[0.02em] text-[var(--text-muted)] tabular-nums">
          {caption}
        </p>
      </div>
    </MotionConfig>
  );
}
