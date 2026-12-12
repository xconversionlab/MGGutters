export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortLabel: string;
  summary: string;
  highlights: string[];
  featured?: boolean;
}

export interface ProjectPhotoSlot {
  id: string;
  title: string;
  locationLabel: string;
  serviceLabel: string;
  imageSrc: string;
  imageAlt: string;
  placeholderComment: string;
}

export interface ServiceAreaCommunity {
  name: string;
  region: 'West & Southwest' | 'North' | 'South & Bay Area' | 'East';
  distanceNote: string;
}

export interface ReviewPlaceholderSlot {
  id: string;
  slotLabel: string;
  serviceTag: string;
  placeholderPrompt: string;
}

export const BUSINESS_INFO = {
  name: 'MG Gutters',
  legalNote: "Montoya's General Gutter",
  tagline: 'Protect your home with quality gutters and reliable service',
  phoneDisplay: '(610) 772-0808',
  phoneHref: 'tel:+16107720808',
  email: 'Montoyasgeneralgutter@outlook.com',
  emailHref: 'mailto:Montoyasgeneralgutter@outlook.com',
  serviceAreaHeadline: 'Houston, TX and surrounding areas',
  serviceAreaRadius: 'Within approximately 60 miles of Houston',
} as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'seamless-gutters',
    number: '01',
    title: '5” and 6” Seamless Gutter Installation',
    shortLabel: '5” & 6” Seamless Gutters',
    summary:
      'Custom-extruded on site to match your exact roofline dimensions, eliminating leaky mid-run seams and protecting your foundation from heavy Houston downpours.',
    highlights: [
      '5” residential & 6” high-capacity profiles',
      'Color-matched aluminum & hidden hangers',
      'Precision slope for steady drainage',
    ],
    featured: true,
  },
  {
    id: 'gutter-cleaning',
    number: '02',
    title: 'Gutter Cleaning',
    shortLabel: 'Gutter Cleaning',
    summary:
      'Thorough hand-clearing of leaves, pine needles, and roof grit followed by full downspout flushing so water flows freely away from your siding and eaves.',
    highlights: [
      'Debris cleared & bagged cleanly',
      'Downspouts checked & flushed',
    ],
  },
  {
    id: 'gutter-repairs',
    number: '03',
    title: 'Gutter Repairs',
    shortLabel: 'Gutter Repairs',
    summary:
      'Fast, lasting fixes for sagging sections, separated miters, leaking end caps, loose fascia fasteners, and storm-damaged runs without pushing unnecessary replacement.',
    highlights: [
      'Re-pitching & hanger reinforcement',
      'Corner miter & seam resealing',
    ],
  },
  {
    id: 'leaf-guards',
    number: '04',
    title: 'Gutter Guard / Leaf Guard Installation',
    shortLabel: 'Gutter & Leaf Guards',
    summary:
      'Durable protective covers engineered to block oak leaves, pine needles, and roof debris while handling high-volume Gulf Coast rainstorms.',
    highlights: [
      'Cuts down annual ladder maintenance',
      'Fits new or existing 5” & 6” gutters',
    ],
  },
  {
    id: 'downspouts',
    number: '05',
    title: 'Downspout Installation and Repair',
    shortLabel: 'Downspouts',
    summary:
      'Properly sized 2×3 and 3×4 downspouts, elbows, and ground extensions positioned to channel roof runoff safely away from slabs, walkways, and flowerbeds.',
    highlights: [
      'Upgraded 3×4 high-flow downspouts',
      'Crushed or detached pipe replacement',
      'Clean wall brackets & splash blocks',
    ],
    featured: true,
  },
];

export const BENEFITS = [
  {
    number: '01',
    title: 'Custom Fit on Every Home',
    description:
      'Seamless gutters are measured and formed to the exact length of each fascia run, reducing weak joints where leaks usually start.',
  },
  {
    number: '02',
    title: 'Sized for Houston Downpours',
    description:
      'We help homeowners choose between 5” standard and 6” oversized profiles with matched downspouts to handle sudden Gulf Coast storms.',
  },
  {
    number: '03',
    title: 'Clean, Respectful Job Sites',
    description:
      'Old hardware, trimmings, and gutter debris are cleared from your yard, driveway, and flowerbeds before we wrap up.',
  },
  {
    number: '04',
    title: 'Straightforward Estimates',
    description:
      'Clear walkthroughs and honest recommendations—whether your home needs a targeted repair, a thorough cleaning, or a full replacement.',
  },
];

export const PROJECT_PHOTO_SLOTS: ProjectPhotoSlot[] = [
  {
    id: 'project-seamless',
    title: '6” Seamless Roofline Installation',
    locationLabel: 'Greater Houston Area',
    serviceLabel: 'Seamless Gutters',
    imageSrc: '/src/assets/images/project_seamless_gutter_install_1797038504667.jpg',
    imageAlt: 'Newly installed white 6-inch seamless aluminum gutter with hidden hangers along residential eaves',
    placeholderComment: 'Replace imageSrc with real MG Gutters seamless gutter installation photo',
  },
  {
    id: 'project-guards',
    title: 'Leaf Guard Debris Protection',
    locationLabel: 'Houston Suburbs',
    serviceLabel: 'Gutter Guards',
    imageSrc: '/src/assets/images/project_leaf_guard_protection_1797038505199.jpg',
    imageAlt: 'Close-up of stainless steel micro-mesh leaf guard installed over residential gutter',
    placeholderComment: 'Replace imageSrc with real MG Gutters leaf guard project photo',
  },
  {
    id: 'project-downspout',
    title: 'Anchored Downspout & Drainage',
    locationLabel: 'Houston Metro',
    serviceLabel: 'Downspouts',
    imageSrc: '/src/assets/images/project_downspout_drainage_1797038504949.jpg',
    imageAlt: 'Cleanly mounted downspout directing rainwater into a splash block away from brick home foundation',
    placeholderComment: 'Replace imageSrc with real MG Gutters downspout installation photo',
  },
];

export const SERVICE_AREAS: ServiceAreaCommunity[] = [
  { name: 'Houston', region: 'West & Southwest', distanceNote: 'Central Metro' },
  { name: 'Katy', region: 'West & Southwest', distanceNote: '~30 mi west' },
  { name: 'Sugar Land', region: 'West & Southwest', distanceNote: '~22 mi southwest' },
  { name: 'Richmond / Rosenberg', region: 'West & Southwest', distanceNote: '~32 mi southwest' },
  { name: 'Missouri City', region: 'West & Southwest', distanceNote: '~18 mi southwest' },
  { name: 'Cypress', region: 'North', distanceNote: '~25 mi northwest' },
  { name: 'Spring', region: 'North', distanceNote: '~24 mi north' },
  { name: 'The Woodlands', region: 'North', distanceNote: '~32 mi north' },
  { name: 'Conroe', region: 'North', distanceNote: '~42 mi north' },
  { name: 'Tomball', region: 'North', distanceNote: '~32 mi northwest' },
  { name: 'Pearland', region: 'South & Bay Area', distanceNote: '~18 mi south' },
  { name: 'Friendswood', region: 'South & Bay Area', distanceNote: '~24 mi southeast' },
  { name: 'League City', region: 'South & Bay Area', distanceNote: '~28 mi southeast' },
  { name: 'Pasadena', region: 'East', distanceNote: '~14 mi southeast' },
  { name: 'Baytown', region: 'East', distanceNote: '~28 mi east' },
  { name: 'Humble / Kingwood', region: 'East', distanceNote: '~22 mi northeast' },
];

export const REVIEW_PLACEHOLDER_SLOTS: ReviewPlaceholderSlot[] = [
  {
    id: 'review-slot-1',
    slotLabel: 'Customer Review Slot 01',
    serviceTag: '5” & 6” Seamless Gutters',
    placeholderPrompt:
      'Space reserved for a verified homeowner review covering seamless gutter installation, color match, and cleanup.',
  },
  {
    id: 'review-slot-2',
    slotLabel: 'Customer Review Slot 02',
    serviceTag: 'Gutter Cleaning & Repairs',
    placeholderPrompt:
      'Space reserved for a verified homeowner review highlighting punctual arrival, leak repair, or thorough debris clearing.',
  },
  {
    id: 'review-slot-3',
    slotLabel: 'Customer Review Slot 03',
    serviceTag: 'Leaf Guards & Downspouts',
    placeholderPrompt:
      'Space reserved for a verified homeowner review sharing feedback on storm drainage improvement and leaf guard performance.',
  },
];
