// All copy and data for the Treza. portfolio lives here so it can be
// swapped for real content later. Every name below is invented.

export const nav = {
  wordmark: 'Treza.',
  links: [
    { label: 'Work', href: '#capabilities' },
    { label: 'Machine', href: '#machine' },
    { label: 'Dashboard', href: '#dashboard' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'Contact', href: '#contact' },
  ],
  cta: 'Hire me',
};

export const hero = {
  eyebrow: 'Mechanical Engineer',
  headlineLines: ['Precision, engineered', 'to move.'],
  subhead: 'From concept sketch to certified assembly — designed, analyzed, and built to tolerance.',
  links: [
    { label: 'Learn more', href: '#capabilities' },
    { label: 'Buy', href: '#contact' },
  ],
};

export const machine = {
  eyebrow: 'Interactive preview',
  title: 'Every part, considered.',
  subhead: 'Drag to inspect the model from every angle.',
  canvasAriaLabel:
    'Interactive 3D preview area. Drag to rotate the model and view it from every angle.',
};

export type Capability = {
  title: string;
  number: string;
  copy: string;
  tone: 'dark' | 'light';
  /**
   * Path to this tile's photo. Points at a dummy illustration by default —
   * replace the file at the same path with your own project photo (a
   * transparent-background PNG works fine; it's rendered with object-fit:
   * contain over the tile's own background, not cropped to fill), or swap
   * the path for a new file under /public/images/capabilities/.
   */
  image?: string;
};

export const capabilities: Capability[] = [
  {
    title: 'CAD & Simulation',
    number: '01',
    copy: 'Parametric models and FEA validation before a single part is cut.',
    tone: 'dark',
    image: '/images/capabilities/cad-simulation.svg',
  },
  {
    title: 'Thermal & Fluids',
    number: '02',
    copy: 'CFD-driven cooling paths and thermal budgets for demanding duty cycles.',
    tone: 'light',
    image: '/images/capabilities/thermal-fluids.svg',
  },
  {
    title: 'Product Design',
    number: '03',
    copy: 'Industrial design and mechanism design developed side by side.',
    tone: 'dark',
    image: '/images/capabilities/product-design.svg',
  },
  {
    title: 'Manufacturing & DFM',
    number: '04',
    copy: 'Tolerance stacks and process selection that keep cost and yield in balance.',
    tone: 'light',
    image: '/images/capabilities/manufacturing-dfm.svg',
  },
  {
    title: 'Prototyping',
    number: '05',
    copy: 'Rapid iterations in print, machined aluminum, and sheet metal.',
    tone: 'dark',
    image: '/images/capabilities/prototyping.svg',
  },
  {
    title: 'Systems Integration',
    number: '06',
    copy: 'Mechanical, electrical, and firmware teams aligned on one interface spec.',
    tone: 'light',
    image: '/images/capabilities/systems-integration.svg',
  },
];

export const dashboard = {
  heading: 'Performance at a glance.',
  stats: [
    { label: 'Projects delivered', value: 120, suffix: '+' },
    { label: 'Years experience', value: 8, suffix: '' },
    { label: 'Efficiency gain', value: 34, suffix: '%' },
    { label: 'Patents', value: 3, suffix: '' },
  ],
  chart: {
    title: 'Projects per year',
    years: ['2019', '2020', '2021', '2022', '2023', '2024', '2025'],
    values: [6, 9, 14, 17, 22, 27, 31],
  },
  rings: [
    { label: 'Design', value: 96 },
    { label: 'Analysis', value: 88 },
    { label: 'Prototyping', value: 92 },
    { label: 'Manufacturing', value: 84 },
  ],
  table: {
    columns: ['Project', 'Sector', 'Status', 'Year'],
    rows: [
      ['Orbital Gear Reducer', 'Aerospace', 'Shipped', '2025'],
      ['Thermal Bus Cold Plate', 'EV Powertrain', 'Shipped', '2024'],
      ['Subsea Actuator Housing', 'Marine', 'In field test', '2024'],
      ['Modular Conveyor Cell', 'Industrial', 'Shipped', '2023'],
      ['Compact Crank Assembly', 'Robotics', 'Shipped', '2023'],
      ['Precision Collet System', 'Manufacturing', 'In development', '2025'],
    ],
  },
};

export type Review = {
  quote: string;
  name: string;
  role: string;
  company: string;
  initials: string;
};

export const reviewCompanies = [
  'Northwind Dynamics',
  'Aerolith Systems',
  'Vantor Robotics',
  'Halcyon Motors',
  'Meridian Energy',
  'Cobalt Forge',
  'Altura Marine',
  'Helix Industrial',
];

export const reviews: Review[] = [
  {
    quote:
      'Treza cut our gearbox vibration by half with a single bearing-preload change. The prototype cycle that used to take us six weeks took eleven days.',
    name: 'Dana Whitfield',
    role: 'VP Engineering',
    company: 'Aerolith Systems',
    initials: 'DW',
  },
  {
    quote:
      'The tolerance stack-up on our housing had been silently failing audits for a year. Treza found it in an afternoon and redesigned the datum scheme the same week.',
    name: 'Marcus Oyelaran',
    role: 'Founder and CEO',
    company: 'Cobalt Forge',
    initials: 'MO',
  },
  {
    quote:
      'We went from a machined bracket to a stamped one without losing stiffness. That single DFM pass took forty percent out of our per-unit cost.',
    name: 'Priya Ashton',
    role: 'Director of Manufacturing',
    company: 'Northwind Dynamics',
    initials: 'PA',
  },
  {
    quote:
      'Our crank assembly ran hot under sustained load for months. Treza traced it to a thermal path nobody had modeled and resolved it in one prototype round.',
    name: 'Leif Haugen',
    role: 'Chief Engineer',
    company: 'Halcyon Motors',
    initials: 'LH',
  },
  {
    quote:
      'The subsea actuator housing needed to survive conditions our in-house team had never designed for. Treza delivered a sealed, serviceable design on the first try.',
    name: 'Renata Souza',
    role: 'Head of Product',
    company: 'Altura Marine',
    initials: 'RS',
  },
  {
    quote:
      'Shortening our prototype cycle meant we could test three mechanism concepts instead of one. That changed the whole direction of the product.',
    name: 'Tomas Berger',
    role: 'VP Engineering',
    company: 'Vantor Robotics',
    initials: 'TB',
  },
];

export const contact = {
  heading: 'Let’s engineer what’s next.',
  email: 'hello@treza.example',
  // Dummy contact handles — replace with your real profile/number.
  linkedinUrl: 'https://www.linkedin.com/in/treza-example',
  whatsappNumber: '+62 812-3456-7890',
  whatsappUrl: 'https://wa.me/628123456789',
  footerLinks: ['Work', 'Machine', 'Dashboard', 'Reviews', 'Contact'],
  footerNote: '© 2026 Treza. All rights reserved. This is a fictional portfolio built for demonstration.',
};

export const collaborationForm = {
  eyebrow: 'Start a project',
  heading: 'Tell me about your project.',
  subhead: 'Fill this in and it opens a pre-filled email you can review and send — no account or sign-up needed.',
  fields: {
    name: { label: 'Name', placeholder: 'Your full name' },
    phone: { label: 'Phone number (WhatsApp)', placeholder: '+62 8xx-xxxx-xxxx' },
    email: { label: 'Email', placeholder: 'you@example.com' },
    request: { label: 'Project request', placeholder: 'What are you looking to build? Scope, timeline, budget range...' },
  },
  submitLabel: 'Send via email',
  note: 'This opens your email app with the details filled in — you can review before sending.',
};
