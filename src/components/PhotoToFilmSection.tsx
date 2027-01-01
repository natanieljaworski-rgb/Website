import { useState } from 'react';
import { ArrowUpRight, MoveHorizontal, Play } from 'lucide-react';
import { HERO_VIDEO, SOURCE_FRAMES } from '../data/portfolio';

type ViewTab = 'compare' | 'gallery' | 'breakdown';

interface PhotoToFilmSectionProps {
  onOpenPhoto: (index: number) => void;
  onJumpToShowreel: (time: number) => void;
}

export function PhotoToFilmSection({
  onOpenPhoto,
  onJumpToShowreel,
}: PhotoToFilmSectionProps) {
  const [activeTab, setActiveTab] = useState<ViewTab>('compare');
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const [splitPercent, setSplitPercent] = useState<number>(50);

  const selectedFrame = SOURCE_FRAMES[selectedIndex];

  return (
    <section
      id="transformation"
      className="py-20 sm:py-28 border-b border-line bg-surface"
    >
      <div className="max-w-[1200px] mx-auto px-6 sm:px-8">
        {/* Header row + interactive segmented control */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-line">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-accent mb-3">
              From Still Photos to Motion
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-ink leading-[1.12]">
              No camera crew on site. Just the room photos you already have.
            </h2>
            <p className="mt-4 text-base text-muted leading-relaxed">
              Every walkthrough below was directed from four straightforward room angles—bridged seamlessly with natural camera pacing, warm lighting balance, and sound.
            </p>
          </div>

          <div
            className="inline-flex items-center gap-1 p-1 bg-band rounded-lg shrink-0 self-start lg:self-end"
            role="tablist"
            aria-label="Photo to film view mode"
          >
            {(
              [
                { id: 'compare', label: 'Compare View' },
                { id: 'gallery', label: 'Photo Set' },
                { id: 'breakdown', label: 'Shot List' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink ${
                  activeTab === tab.id
                    ? 'bg-surface text-ink shadow-xs'
                    : 'text-muted hover:text-ink'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab 1: Interactive Still-to-Video Comparison */}
        {activeTab === 'compare' && (
          <div className="pt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            {/* Left selector rail */}
            <div className="lg:col-span-4 flex flex-col justify-between gap-6">
              <div className="divide-y divide-line border-b border-line">
                {SOURCE_FRAMES.map((frame, idx) => {
                  const isSelected = idx === selectedIndex;
                  return (
                    <button
                      key={frame.id}
                      type="button"
                      onClick={() => setSelectedIndex(idx)}
                      className={`w-full text-left py-4 flex items-start justify-between gap-4 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink ${
                        isSelected ? 'text-ink' : 'text-muted hover:text-ink'
                      }`}
                    >
                      <div className="space-y-1 min-w-0">
                        <div className="flex items-center gap-2 text-xs font-mono tabular-nums">
                          <span
                            className={
                              isSelected ? 'text-accent font-medium' : 'text-muted'
                            }
                          >
                            {frame.index}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{frame.zone}</span>
                        </div>
                        <p
                          className={`text-base leading-snug ${
                            isSelected ? 'font-semibold text-ink' : 'font-medium'
                          }`}
                        >
                          {frame.title}
                        </p>
                      </div>
                      <span className="text-xs font-mono tabular-nums pt-0.5 shrink-0">
                        {frame.timecode}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="space-y-4">
                <p className="text-sm text-muted leading-relaxed">
                  {selectedFrame.cameraMove}. {selectedFrame.transitionNote}.
                </p>
                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onJumpToShowreel(selectedFrame.timestamp)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-ink text-white text-sm font-medium hover:bg-ink/88 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2"
                  >
                    <Play className="w-3.5 h-3.5 fill-white" aria-hidden="true" />
                    Jump to {selectedFrame.timecode}
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenPhoto(selectedIndex)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-ink hover:text-accent transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
                  >
                    Inspect Still
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

            {/* Right interactive slider canvas: Left = Still Photo, Right = Live Looping Film */}
            <div className="lg:col-span-8 flex flex-col gap-3">
              <div className="relative rounded-2xl overflow-hidden bg-cinema aspect-video select-none">
                {/* Base layer: live looping cinematic video */}
                <video
                  src={HERO_VIDEO.src}
                  poster={selectedFrame.image}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover block"
                />

                {/* Clipped top layer: selected still source photo */}
                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{
                    clipPath: `inset(0 ${100 - splitPercent}% 0 0)`,
                  }}
                >
                  <img
                    src={selectedFrame.image}
                    alt={selectedFrame.alt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover block"
                  />
                </div>

                {/* Vertical divider handle */}
                <div
                  className="pointer-events-none absolute top-0 bottom-0 w-px bg-white/90 shadow-[0_0_8px_rgba(0,0,0,0.4)]"
                  style={{ left: `${splitPercent}%` }}
                >
                  <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-white text-ink shadow-md flex items-center justify-center">
                    <MoveHorizontal className="w-4 h-4" aria-hidden="true" />
                  </div>
                </div>

                {/* Corner labels with measured scrims */}
                <div className="pointer-events-none absolute bottom-0 inset-x-0 px-5 py-3.5 bg-gradient-to-t from-black/75 via-black/30 to-transparent flex items-center justify-between text-xs font-medium text-white">
                  <span>Still Photo ({selectedFrame.index})</span>
                  <span>Directed Video</span>
                </div>

                {/* Accessible invisible range input covering the canvas for smooth drag & keyboard scrub */}
                <input
                  type="range"
                  min={5}
                  max={95}
                  step={1}
                  value={splitPercent}
                  onChange={(e) => setSplitPercent(Number(e.target.value))}
                  aria-label="Drag to compare still room photo with the finished video"
                  className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
                />
              </div>

              <div className="flex items-center justify-between gap-4 text-xs text-muted px-1">
                <span>Drag the divider left or right to compare the still frame against the live walkthrough.</span>
                <span className="font-mono tabular-nums shrink-0">
                  {splitPercent}% still
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Clean 2x2 Source Photo Set Gallery */}
        {activeTab === 'gallery' && (
          <div className="pt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
            {SOURCE_FRAMES.map((frame, idx) => (
              <button
                key={frame.id}
                type="button"
                onClick={() => onOpenPhoto(idx)}
                className="group text-left flex flex-col gap-3 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-4 rounded-xl"
              >
                <div className="relative overflow-hidden rounded-xl bg-band aspect-video">
                  <img
                    src={frame.image}
                    alt={frame.alt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <div>
                    <h3 className="text-base font-semibold text-ink group-hover:text-accent transition-colors">
                      {frame.index}. {frame.title}
                    </h3>
                    <p className="text-sm text-muted mt-0.5">{frame.zone}</p>
                  </div>
                  <span className="text-xs font-mono tabular-nums text-muted shrink-0">
                    {frame.timecode}
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Tab 3: Editorial Shot Breakdown Table */}
        {activeTab === 'breakdown' && (
          <div className="pt-10 overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="border-b border-ink/20 text-xs font-medium text-muted">
                  <th className="py-3 pr-6">Frame</th>
                  <th className="py-3 pr-6">Room Angle</th>
                  <th className="py-3 pr-6">Camera Direction</th>
                  <th className="py-3 pr-6">Lighting Note</th>
                  <th className="py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line text-sm">
                {SOURCE_FRAMES.map((frame) => (
                  <tr key={frame.id} className="align-top">
                    <td className="py-5 pr-6 font-mono tabular-nums text-muted whitespace-nowrap">
                      {frame.index} · {frame.timecode}
                    </td>
                    <td className="py-5 pr-6">
                      <p className="font-semibold text-ink">{frame.title}</p>
                      <p className="text-muted text-xs mt-0.5">{frame.zone}</p>
                    </td>
                    <td className="py-5 pr-6 text-ink/85 leading-relaxed max-w-xs">
                      {frame.cameraMove}
                    </td>
                    <td className="py-5 pr-6 text-muted leading-relaxed max-w-xs">
                      {frame.lightingNote}
                    </td>
                    <td className="py-5 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => onJumpToShowreel(frame.timestamp)}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-ink hover:text-accent transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
                      >
                        Preview
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
