/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useState } from 'react';
import {
  ArrowRight,
  ArrowUp,
  Maximize2,
  Menu,
  Play,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  CONTACT_EMAIL,
  DELIVERABLES,
  HERO_VIDEO,
  KEY_SPECS,
  MARQUEE_ITEMS,
  PHOTO_TIPS,
  PROCESS_STEPS,
} from './data/portfolio';
import { ShowreelPlayer } from './components/ShowreelPlayer';
import { PhotoToFilmSection } from './components/PhotoToFilmSection';
import { LightboxModal, type LightboxState } from './components/LightboxModal';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [heroMuted, setHeroMuted] = useState(true);
  const [lightbox, setLightbox] = useState<LightboxState>(null);
  const [seekTarget, setSeekTarget] = useState<{
    time: number;
    nonce: number;
  } | null>(null);

  const handleJumpToShowreel = useCallback((time: number) => {
    setSeekTarget({ time, nonce: Date.now() });
    const el = document.getElementById('showreel');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const navLinks = [
    { href: '#showreel', label: 'Showreel' },
    { href: '#transformation', label: 'From Photos' },
    { href: '#process', label: 'Process' },
    { href: '#deliverables', label: 'Deliverables' },
  ];

  return (
    <div className="min-h-screen bg-canvas text-ink flex flex-col">
      {/* 3-Zone Top Navigation Bar */}
      <header className="sticky top-0 z-40 h-16 bg-canvas/92 backdrop-blur-md border-b border-line">
        <div className="max-w-[1200px] h-full mx-auto px-6 sm:px-8 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#top"
            className="text-base sm:text-lg font-semibold tracking-tight text-ink whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink rounded"
          >
            James Jameson
          </a>

          {/* Zone 2: 4 clean single-line navigation links */}
          <nav
            className="hidden md:flex items-center gap-7 text-sm font-medium text-muted"
            aria-label="Primary navigation"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-ink transition-colors duration-150 whitespace-nowrap shrink-0 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink rounded"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Mobile menu trigger */}
          <div className="md:hidden flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="w-10 h-10 rounded-lg border border-line flex items-center justify-center text-ink hover:bg-band transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Menu className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile dropdown navigation */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="md:hidden bg-canvas border-b border-line px-6 py-4 flex flex-col gap-3"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 text-base font-medium text-ink border-b border-line/60 last:border-b-0"
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main id="top" className="flex-1">
        {/* Section 1: Split-Screen Hero + Full-Width Proof Strip */}
        <section className="pt-12 pb-16 sm:pt-20 sm:pb-24 border-b border-line">
          <div className="max-w-[1200px] mx-auto px-6 sm:px-8 space-y-14 sm:space-y-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              {/* Left editorial column */}
              <div className="lg:col-span-5 flex flex-col justify-between gap-8">
                <div className="space-y-5">
                  <p className="text-sm font-medium text-accent">
                    Cinematic Room Videos
                  </p>
                  <h1 className="font-semibold tracking-tight text-ink text-[clamp(2.25rem,4.1vw,3.5rem)] leading-[1.08]">
                    Your room photos, directed into{' '}
                    <span className="font-serif italic font-medium tracking-normal text-[1.08em]">
                      immersive
                    </span>{' '}
                    films.
                  </h1>
                  <p className="text-base sm:text-[17px] text-muted leading-relaxed max-w-[52ch]">
                    All I need are photos of the room. I transform static hospitality and property stills into smooth, cinematic walkthrough videos ready for your website, Google Sites portfolio, or booking listing.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-5 pt-2">
                  <a
                    href="#showreel"
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-ink text-white text-sm font-medium hover:bg-ink/88 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2"
                  >
                    <Play className="w-3.5 h-3.5 fill-white" aria-hidden="true" />
                    Watch Sample Film
                  </a>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-ink hover:text-accent transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink rounded"
                  >
                    Send Your Photos
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Right visual anchor: live auto-playing muted film preview */}
              <div className="lg:col-span-7 relative rounded-2xl overflow-hidden bg-cinema min-h-[260px] sm:min-h-[340px] lg:min-h-0 shadow-[0_24px_60px_-28px_rgba(20,21,23,0.4)]">
                <video
                  src={HERO_VIDEO.src}
                  poster={HERO_VIDEO.poster}
                  autoPlay
                  loop
                  muted={heroMuted}
                  playsInline
                  className="w-full h-full lg:h-full object-cover aspect-video lg:aspect-auto block"
                />

                {/* Measured scrim with crisp bottom metadata and quick controls */}
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 bg-gradient-to-t from-black/80 via-black/35 to-transparent flex items-end justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-white text-sm font-medium truncate">
                      {HERO_VIDEO.title}
                    </p>
                    <p className="text-white/80 text-xs font-mono tabular-nums mt-0.5">
                      {HERO_VIDEO.durationLabel} · {HERO_VIDEO.fps} fps · {HERO_VIDEO.aspect}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setHeroMuted((m) => !m)}
                      aria-label={heroMuted ? 'Unmute preview audio' : 'Mute preview audio'}
                      className="w-10 h-10 rounded-full bg-black/45 hover:bg-black/70 text-white flex items-center justify-center backdrop-blur-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      {heroMuted ? (
                        <VolumeX className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <Volume2 className="w-4 h-4" aria-hidden="true" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => setLightbox({ kind: 'video', startTime: 0 })}
                      aria-label="Play full screen"
                      className="w-10 h-10 rounded-full bg-white text-ink hover:bg-white/90 flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      <Maximize2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Full-width horizontal proof strip below hero split */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 pt-10 border-t border-line">
              {KEY_SPECS.map((spec) => (
                <div key={spec.label} className="space-y-1.5">
                  <p className="text-2xl sm:text-3xl font-semibold tracking-tight text-ink tabular-nums">
                    {spec.value}
                  </p>
                  <p className="text-sm font-medium text-ink">{spec.label}</p>
                  <p className="text-xs text-muted leading-relaxed">
                    {spec.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 2: Featured Showreel Stage with Custom Controls */}
        <section id="showreel" className="py-20 sm:py-28 bg-canvas">
          <div className="max-w-[1200px] mx-auto px-6 sm:px-8 space-y-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <div className="max-w-xl">
                <p className="text-sm font-medium text-accent mb-3">
                  Featured Sample
                </p>
                <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-ink leading-[1.12]">
                  {HERO_VIDEO.title}
                </h2>
              </div>
              <p className="text-sm text-muted max-w-sm leading-relaxed">
                {HERO_VIDEO.audioNote}. Click <strong className="font-medium text-ink">Sound Off</strong> in the bar below to hear the finished mix, or jump between chapters.
              </p>
            </div>

            <ShowreelPlayer
              externalSeekTime={seekTarget}
              onOpenLightbox={(time) =>
                setLightbox({ kind: 'video', startTime: time })
              }
            />
          </div>
        </section>

        {/* Subtle Animated Marquee Section Divider */}
        <div
          className="border-y border-line bg-surface overflow-hidden py-4"
          aria-hidden="true"
        >
          <div className="marquee-track text-sm font-serif italic text-muted tracking-wide">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <span key={`${item}-${idx}`} className="flex items-center shrink-0">
                <span className="px-6 whitespace-nowrap">{item}</span>
                <span className="text-line">·</span>
              </span>
            ))}
          </div>
        </div>

        {/* Section 3: Interactive From Photos to Film Comparison & Gallery */}
        <PhotoToFilmSection
          onOpenPhoto={(index) => setLightbox({ kind: 'photo', index })}
          onJumpToShowreel={handleJumpToShowreel}
        />

        {/* Section 4: Process Steps */}
        <section id="process" className="py-20 sm:py-28 bg-canvas border-b border-line">
          <div className="max-w-[1200px] mx-auto px-6 sm:px-8 space-y-12">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-accent mb-3">
                Simple Workflow
              </p>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-ink leading-[1.12]">
                Three straightforward steps from still photos to finished film.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {PROCESS_STEPS.map((step) => (
                <div
                  key={step.number}
                  className="pt-6 border-t border-ink/20 space-y-3"
                >
                  <p className="text-xs font-mono tabular-nums text-accent font-medium">
                    Step {step.number}
                  </p>
                  <h3 className="text-xl font-semibold text-ink tracking-tight">
                    {step.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-muted leading-relaxed">
                    {step.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 5: Deliverables & Photo Preparation Checklist */}
        <section
          id="deliverables"
          className="py-20 sm:py-28 bg-surface"
        >
          <div className="max-w-[1200px] mx-auto px-6 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16">
            {/* Deliverables column */}
            <div className="lg:col-span-7 space-y-8">
              <div>
                <p className="text-sm font-medium text-accent mb-3">
                  What You Receive
                </p>
                <h2 className="text-3xl font-semibold tracking-tight text-ink leading-[1.15]">
                  Ready to embed anywhere guests book or browse.
                </h2>
              </div>

              <div className="divide-y divide-line border-y border-line">
                {DELIVERABLES.map((item) => (
                  <div
                    key={item.title}
                    className="py-5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 sm:gap-8"
                  >
                    <div className="space-y-1 max-w-md">
                      <h3 className="text-base font-semibold text-ink">
                        {item.title}
                      </h3>
                      <p className="text-sm text-muted leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                    <span className="text-xs font-mono tabular-nums text-muted shrink-0">
                      {item.spec}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Photo tips column */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <p className="text-sm font-medium text-accent mb-3">
                  Photo Checklist
                </p>
                <h2 className="text-3xl font-semibold tracking-tight text-ink leading-[1.15]">
                  How to get the best result from your stills.
                </h2>
              </div>

              <ol className="space-y-6">
                {PHOTO_TIPS.map((tip, idx) => (
                  <li key={tip.title} className="flex gap-4 items-start">
                    <span className="text-xs font-mono tabular-nums text-accent font-medium pt-1 shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <div className="space-y-1">
                      <h3 className="text-base font-semibold text-ink">
                        {tip.title}
                      </h3>
                      <p className="text-sm text-muted leading-relaxed">
                        {tip.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>
      </main>

      {/* Clean Minimal Footer */}
      <footer className="bg-surface border-t border-line py-10">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1">
            <p className="text-base font-semibold text-ink">James Jameson</p>
            <p className="text-xs text-muted">
              Cinematic promotional room videos from still photography ·{' '}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-ink hover:text-accent transition-colors underline underline-offset-2"
              >
                {CONTACT_EMAIL}
              </a>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-muted">
            <a href="#showreel" className="hover:text-ink transition-colors">
              Showreel
            </a>
            <a href="#transformation" className="hover:text-ink transition-colors">
              From Photos
            </a>
            <a href="#process" className="hover:text-ink transition-colors">
              Process
            </a>
            <a
              href="#top"
              className="inline-flex items-center gap-1 text-ink hover:text-accent transition-colors font-medium"
            >
              Back to top
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>

      {/* Fullscreen Lightbox for Video & Source Photos */}
      <LightboxModal
        state={lightbox}
        onClose={() => setLightbox(null)}
        onChangePhoto={(index) => setLightbox({ kind: 'photo', index })}
      />
    </div>
  );
}
