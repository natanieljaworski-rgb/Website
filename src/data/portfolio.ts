export const CONTACT_EMAIL = 'jamesjemeson@gmail.com';

export const HERO_VIDEO = {
  src: '/assets/aistudio/hotelroomvideo_f4818c16.mp4',
  poster: '/assets/frames/frame_bedroom_mid.jpg',
  title: 'Mediterranean Family Suite',
  subtitle: 'Single continuous walkthrough directed from room photography',
  durationLabel: '00:10',
  durationSeconds: 10,
  fps: 24,
  resolution: '1280 × 720',
  aspect: '16:9',
  audioNote: 'Original ambient piano soundtrack included',
};

export interface ChapterMarker {
  id: string;
  label: string;
  time: number;
  timecode: string;
  note: string;
}

export const VIDEO_CHAPTERS: ChapterMarker[] = [
  {
    id: 'bedroom',
    label: 'Suite Overview',
    time: 0,
    timecode: '00:00',
    note: 'Opening drift framing the double and twin beds against the dark slate wall and natural balcony light.',
  },
  {
    id: 'vanity',
    label: 'Vanity & Entry',
    time: 4.5,
    timecode: '00:04',
    note: 'Lateral pan across warm sconce lighting and oak vanity toward the open en-suite doorway.',
  },
  {
    id: 'bathroom',
    label: 'Bathroom Reveal',
    time: 7.4,
    timecode: '00:07',
    note: 'Forward push into the vessel sink, dark mosaic tile column, and glass walk-in shower.',
  },
];

export interface SourceFrame {
  id: string;
  index: string;
  title: string;
  zone: string;
  timestamp: number;
  timecode: string;
  image: string;
  alt: string;
  cameraMove: string;
  lightingNote: string;
  transitionNote: string;
}

export const SOURCE_FRAMES: SourceFrame[] = [
  {
    id: 'bedroom-angle',
    index: '01',
    title: 'Double & Twin Bedroom',
    zone: 'Main Suite',
    timestamp: 2.4,
    timecode: '00:02.4',
    image: '/assets/frames/frame_bedroom_mid.jpg',
    alt: 'Hotel suite bedroom featuring a double bed and twin bed against a charcoal accent wall with soft balcony daylight',
    cameraMove: 'Slow dolly-in with gentle leftward arc',
    lightingNote: 'Balanced daylight from sheer curtains paired with warm wall sconces',
    transitionNote: 'Holds establishing framing before gliding toward the left vanity edge',
  },
  {
    id: 'doorway-angle',
    index: '02',
    title: 'Vanity & Bathroom Threshold',
    zone: 'Transition Zone',
    timestamp: 4.8,
    timecode: '00:04.8',
    image: '/assets/frames/frame_doorway.jpg',
    alt: 'Dressing table and illuminated mirror beside the open wooden doorway leading into the hotel bathroom',
    cameraMove: 'Steadicam lateral slide past the mirror frame',
    lightingNote: 'Warm overhead fixture bridging soft bedroom tones into crisp tile reflections',
    transitionNote: 'Uses the vertical wooden door frame as a natural spatial reveal',
  },
  {
    id: 'entry-angle',
    index: '03',
    title: 'En-Suite Portal Framing',
    zone: 'Doorway Axis',
    timestamp: 6.4,
    timecode: '00:06.4',
    image: '/assets/frames/frame_entry.jpg',
    alt: 'Symmetrical view centered through the wooden bathroom doorway revealing the sink, dark feature wall, and glass shower',
    cameraMove: 'Centered axial push forward at eye level',
    lightingNote: 'Cool recessed ceiling light balancing the warm oak doorframe',
    transitionNote: 'Aligns perspective lines smoothly before stepping inside the bathroom',
  },
  {
    id: 'bathroom-angle',
    index: '04',
    title: 'Bathroom & Walk-In Shower',
    zone: 'En-Suite',
    timestamp: 8.6,
    timecode: '00:08.6',
    image: '/assets/frames/frame_bathroom.jpg',
    alt: 'Interior hotel bathroom with white rectangular vessel sink, dark textured mosaic tile accent strip, and glass shower enclosure',
    cameraMove: 'Subtle forward settle toward the textured tile wall',
    lightingNote: 'Clean specular highlights on chrome fixtures and frosted shower glass',
    transitionNote: 'Concludes on a calm, symmetrical hero composition ready to loop',
  },
];

export const KEY_SPECS = [
  {
    value: '3–6',
    label: 'Room photos needed',
    detail: 'Daylight phone or DSLR stills work well',
  },
  {
    value: '10–60s',
    label: 'Tailored runtime',
    detail: 'Sized for listings, websites, or reels',
  },
  {
    value: '16:9 / 9:16',
    label: 'Aspect formats',
    detail: 'Widescreen web hero and vertical social cut',
  },
  {
    value: '48 Hours',
    label: 'Standard delivery',
    detail: 'From photo handoff to final MP4 master',
  },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Share Your Room Photos',
    body: 'Send 3 to 6 clear photos of your suite, apartment, or interior space. No on-site film crew, travel costs, or furniture reset required.',
  },
  {
    number: '02',
    title: 'Motion & Atmosphere Direction',
    body: 'Each still is sequenced into a natural walkthrough path with steady camera movement, balanced warm-to-cool color grading, and subtle ambient music.',
  },
  {
    number: '03',
    title: 'Receive Your Final Film',
    body: 'You receive a high-bitrate MP4 ready to drop straight into Google Sites, your booking page, Instagram Reels, or property listing.',
  },
];

export const PHOTO_TIPS = [
  {
    title: 'Keep vertical lines straight',
    detail: 'Shoot near chest or eye height so doors, mirrors, and curtains align naturally across cuts.',
  },
  {
    title: 'Open curtains & turn on warm lamps',
    detail: 'Blending daylight with bedside sconces gives depth and richness when animated.',
  },
  {
    title: 'Include overlapping angles',
    detail: 'If a bedroom photo shows the doorway edge, moving into the bathroom feels seamless.',
  },
  {
    title: 'Skip heavy filters',
    detail: 'Unedited JPEG or PNG originals preserve the sharpest textures for final color grading.',
  },
];

export const DELIVERABLES = [
  {
    title: 'Widescreen Hero Film',
    spec: '16:9 · MP4',
    detail: 'Ideal for hotel websites, Google Sites embeds, YouTube headers, and desktop booking pages.',
  },
  {
    title: 'Vertical Social Cut',
    spec: '9:16 · MP4',
    detail: 'Reframed for Instagram Reels, TikTok, YouTube Shorts, and mobile guest inquiries.',
  },
  {
    title: 'Seamless Silent Loop',
    spec: 'Autoplay Web Ready',
    detail: 'Lightweight muted loop tailored for background headers with zero jarring jump cuts.',
  },
  {
    title: 'Licensed Sound & Color',
    spec: 'Graded Master',
    detail: 'Calm instrumental score paired with consistent skin-free interior color tones.',
  },
];

export const MARQUEE_ITEMS = [
  'Still photography to motion',
  'Boutique hotels & resorts',
  'Vacation villas & rentals',
  'Real estate listings',
  'Interior design portfolios',
  'Ambient sound & color grade',
];
