import { useEffect, useRef } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_VIDEO, SOURCE_FRAMES } from '../data/portfolio';

export type LightboxState =
  | { kind: 'video'; startTime?: number }
  | { kind: 'photo'; index: number }
  | null;

interface LightboxModalProps {
  state: LightboxState;
  onClose: () => void;
  onChangePhoto: (index: number) => void;
}

export function LightboxModal({
  state,
  onClose,
  onChangePhoto,
}: LightboxModalProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (!state) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (state.kind === 'photo' && e.key === 'ArrowRight') {
        onChangePhoto((state.index + 1) % SOURCE_FRAMES.length);
      } else if (state.kind === 'photo' && e.key === 'ArrowLeft') {
        onChangePhoto(
          (state.index - 1 + SOURCE_FRAMES.length) % SOURCE_FRAMES.length,
        );
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [state, onClose, onChangePhoto]);

  useEffect(() => {
    if (state?.kind === 'video' && videoRef.current) {
      videoRef.current.currentTime = state.startTime ?? 0;
      videoRef.current.play().catch(() => {});
    }
  }, [state]);

  if (!state) return null;

  const activePhoto =
    state.kind === 'photo' ? SOURCE_FRAMES[state.index] : null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={
        state.kind === 'video'
          ? 'Fullscreen video preview'
          : activePhoto?.title ?? 'Room photo preview'
      }
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close viewer"
        className="fixed top-4 right-4 sm:top-6 sm:right-6 z-50 w-11 h-11 rounded-full bg-white/12 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        <X className="w-5 h-5" aria-hidden="true" />
      </button>

      <div
        className="w-full max-w-5xl space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        {state.kind === 'video' ? (
          <>
            <div className="rounded-xl overflow-hidden bg-black">
              <video
                ref={videoRef}
                src={HERO_VIDEO.src}
                poster={HERO_VIDEO.poster}
                controls
                playsInline
                loop
                className="w-full max-h-[75vh] object-contain mx-auto block"
              />
            </div>
            <div className="flex flex-wrap items-baseline justify-between gap-4 text-white px-1">
              <div>
                <h3 className="text-lg font-medium">{HERO_VIDEO.title}</h3>
                <p className="text-sm text-white/70 mt-0.5">
                  {HERO_VIDEO.subtitle}
                </p>
              </div>
              <p className="text-xs font-mono tabular-nums text-white/70">
                {HERO_VIDEO.durationLabel} · {HERO_VIDEO.fps} fps · {HERO_VIDEO.resolution}
              </p>
            </div>
          </>
        ) : activePhoto ? (
          <>
            <div className="relative rounded-xl overflow-hidden bg-black flex items-center justify-center">
              <img
                src={activePhoto.image}
                alt={activePhoto.alt}
                referrerPolicy="no-referrer"
                className="w-full max-h-[72vh] object-contain block"
              />

              <button
                type="button"
                onClick={() =>
                  onChangePhoto(
                    (state.index - 1 + SOURCE_FRAMES.length) %
                      SOURCE_FRAMES.length,
                  )
                }
                aria-label="Previous room photo"
                className="absolute left-3 sm:left-4 w-11 h-11 rounded-full bg-black/55 hover:bg-black/80 text-white flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() =>
                  onChangePhoto((state.index + 1) % SOURCE_FRAMES.length)
                }
                aria-label="Next room photo"
                className="absolute right-3 sm:right-4 w-11 h-11 rounded-full bg-black/55 hover:bg-black/80 text-white flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-3 text-white px-1">
              <div>
                <h3 className="text-lg font-medium">
                  {activePhoto.index}. {activePhoto.title}
                </h3>
                <p className="text-sm text-white/75 mt-1">
                  {activePhoto.cameraMove} · {activePhoto.lightingNote}
                </p>
              </div>
              <p className="text-xs font-mono tabular-nums text-white/70 shrink-0">
                {activePhoto.zone} · Frame {activePhoto.timecode}
              </p>
            </div>
          </>
        ) : null}
      </div>
    </div>
  );
}
