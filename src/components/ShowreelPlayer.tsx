import { useEffect, useRef, useState } from 'react';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize2,
  RotateCcw,
} from 'lucide-react';
import { HERO_VIDEO, VIDEO_CHAPTERS } from '../data/portfolio';

interface ShowreelPlayerProps {
  onOpenLightbox: (time?: number) => void;
  externalSeekTime?: { time: number; nonce: number } | null;
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '00:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function ShowreelPlayer({
  onOpenLightbox,
  externalSeekTime,
}: ShowreelPlayerProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(HERO_VIDEO.durationSeconds);
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const [videoError, setVideoError] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !externalSeekTime) return;
    video.currentTime = Math.max(0, Math.min(externalSeekTime.time, duration));
    setCurrentTime(video.currentTime);
    video
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => {
        // Ignore autoplay promise rejection if browser restricts playback
      });
  }, [externalSeekTime, duration]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused || video.ended) {
      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !video.muted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
    if (!nextMuted && video.paused) {
      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    }
  };

  const handleScrub = (e: React.ChangeEvent<HTMLInputElement>) => {
    const video = videoRef.current;
    const nextTime = Number(e.target.value);
    if (!video) return;
    video.currentTime = nextTime;
    setCurrentTime(nextTime);
  };

  const jumpToChapter = (time: number) => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = time;
    setCurrentTime(time);
    video
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => {});
  };

  const handleSpeedChange = (rate: number) => {
    const video = videoRef.current;
    if (!video) return;
    video.playbackRate = rate;
    setPlaybackRate(rate);
  };

  const handleReplay = () => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = 0;
    setCurrentTime(0);
    video
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => {});
  };

  const activeChapter = [...VIDEO_CHAPTERS]
    .reverse()
    .find((ch) => currentTime >= ch.time - 0.15) ?? VIDEO_CHAPTERS[0];

  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <div className="space-y-6">
      <div className="relative bg-cinema rounded-2xl overflow-hidden shadow-[0_24px_60px_-24px_rgba(20,21,23,0.35)]">
        {!videoError ? (
          <video
            ref={videoRef}
            src={HERO_VIDEO.src}
            poster={HERO_VIDEO.poster}
            className="w-full aspect-video object-cover block cursor-pointer"
            playsInline
            loop
            muted={isMuted}
            preload="metadata"
            onClick={togglePlay}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
            onLoadedMetadata={(e) => {
              if (e.currentTarget.duration && Number.isFinite(e.currentTarget.duration)) {
                setDuration(e.currentTarget.duration);
              }
            }}
            onError={() => setVideoError(true)}
          />
        ) : (
          <div className="w-full aspect-video flex flex-col items-center justify-center bg-cinema text-white/80 p-8 text-center">
            <img
              src={HERO_VIDEO.poster}
              alt={HERO_VIDEO.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover opacity-50 absolute inset-0"
            />
            <p className="relative z-10 text-base font-medium">
              Preview frame shown — video file could not be loaded.
            </p>
          </div>
        )}

        {/* Measured scrim overlay for centered play trigger when paused */}
        {!isPlaying && !videoError && (
          <button
            type="button"
            onClick={togglePlay}
            aria-label="Play promotional room video"
            className="absolute inset-0 flex items-center justify-center bg-black/20 hover:bg-black/30 transition-colors duration-200 cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-inset"
          >
            <span className="w-20 h-20 rounded-full bg-white text-ink flex items-center justify-center shadow-lg transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105">
              <Play className="w-7 h-7 fill-ink translate-x-0.5" aria-hidden="true" />
            </span>
          </button>
        )}

        {/* Top subtle info bar on video */}
        <div className="pointer-events-none absolute top-0 inset-x-0 p-5 sm:p-6 bg-gradient-to-b from-black/65 via-black/25 to-transparent flex items-start justify-between gap-4">
          <div>
            <p className="text-white text-sm font-medium tracking-wide">
              {HERO_VIDEO.title}
            </p>
            <p className="text-white/75 text-xs font-mono tabular-nums mt-0.5">
              {HERO_VIDEO.resolution} · {HERO_VIDEO.fps} fps · {HERO_VIDEO.aspect}
            </p>
          </div>
          <span className="text-white/85 text-xs font-mono tabular-nums">
            {activeChapter.label}
          </span>
        </div>

        {/* Custom cinema control bar */}
        <div className="bg-[#111214] border-t border-white/10 px-4 sm:px-6 py-4 space-y-3">
          {/* Scrub timeline */}
          <div className="relative flex items-center">
            <input
              type="range"
              min={0}
              max={duration}
              step={0.05}
              value={currentTime}
              onChange={handleScrub}
              aria-label="Seek video timeline"
              className="cinema-range w-full h-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 rounded"
              style={{
                backgroundImage: `linear-gradient(to right, #d69c57 0%, #d69c57 ${progressPct}%, rgba(255,255,255,0.22) ${progressPct}%, rgba(255,255,255,0.22) 100%)`,
                backgroundSize: '100% 3px',
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'center',
              }}
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 text-white">
            {/* Left playback controls */}
            <div className="flex items-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? 'Pause video' : 'Play video'}
                className="w-10 h-10 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                {isPlaying ? (
                  <Pause className="w-4 h-4 fill-white" aria-hidden="true" />
                ) : (
                  <Play className="w-4 h-4 fill-white translate-x-0.5" aria-hidden="true" />
                )}
              </button>

              <button
                type="button"
                onClick={handleReplay}
                aria-label="Restart video"
                className="w-10 h-10 rounded-lg hover:bg-white/10 flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? 'Unmute audio soundtrack' : 'Mute audio soundtrack'}
                className="h-10 px-3 rounded-lg hover:bg-white/10 flex items-center gap-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                {isMuted ? (
                  <>
                    <VolumeX className="w-4 h-4" aria-hidden="true" />
                    <span className="hidden sm:inline">Sound Off</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="w-4 h-4 text-[#e0ab6c]" aria-hidden="true" />
                    <span className="hidden sm:inline">Sound On</span>
                  </>
                )}
              </button>

              <span className="text-xs font-mono tabular-nums text-white/80 pl-1 whitespace-nowrap">
                {formatTime(currentTime)} / {formatTime(duration)}
              </span>
            </div>

            {/* Right speed + fullscreen */}
            <div className="flex items-center gap-2 sm:gap-3">
              <div
                className="flex items-center gap-1 bg-white/5 p-1 rounded-lg"
                role="group"
                aria-label="Playback speed"
              >
                {[0.5, 1, 1.5].map((rate) => (
                  <button
                    key={rate}
                    type="button"
                    onClick={() => handleSpeedChange(rate)}
                    className={`px-2.5 py-1.5 text-xs font-mono tabular-nums rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                      playbackRate === rate
                        ? 'bg-white text-ink font-medium'
                        : 'text-white/70 hover:text-white'
                    }`}
                  >
                    {rate}×
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => {
                  if (videoRef.current) videoRef.current.pause();
                  onOpenLightbox(currentTime);
                }}
                aria-label="Open video fullscreen viewer"
                className="h-10 px-3 rounded-lg bg-white/10 hover:bg-white/20 flex items-center gap-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <Maximize2 className="w-4 h-4" aria-hidden="true" />
                <span className="hidden sm:inline">Expand</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Clickable chapter markers below player */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
        {VIDEO_CHAPTERS.map((chapter, idx) => {
          const isActive = activeChapter.id === chapter.id;
          return (
            <button
              key={chapter.id}
              type="button"
              onClick={() => jumpToChapter(chapter.time)}
              className={`text-left pt-4 border-t transition-colors duration-200 cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-4 ${
                isActive ? 'border-accent' : 'border-line hover:border-ink/40'
              }`}
            >
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-sm font-semibold text-ink group-hover:text-accent transition-colors">
                  {String(idx + 1).padStart(2, '0')}. {chapter.label}
                </span>
                <span
                  className={`text-xs font-mono tabular-nums ${
                    isActive ? 'text-accent font-medium' : 'text-muted'
                  }`}
                >
                  {chapter.timecode}
                </span>
              </div>
              <p className="mt-2 text-sm text-muted leading-relaxed">
                {chapter.note}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
