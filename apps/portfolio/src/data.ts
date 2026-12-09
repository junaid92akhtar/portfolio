// All portfolio content lives here — edit this file to personalise the site.
export const profile = {
  name: 'Junaid Akhtar',
  short: 'Junaid',
  initials: 'JA',
  username: 'junaid92akhtar',
  roles: ['Web Developer' , 'Graphic Designer' , 'Media Producer' , 'Video Editor' ],
  title: 'Web Developer & Graphic Designer',
  intro: 'I create digital experiences and visual stories from India, bringing together web development, graphic design, and media production.',
  email: 'Junaid92akhtar@gmail.com',
  whatsapp: '918589823045',
  location: 'India',
};

export const about = {
  title: 'Building for the web and shaping ideas through design and media',
  body: [
    'I’m Junaid, a web developer and graphic designer with a focus on useful digital platforms and thoughtful visual communication.',
    'At Darul Huda Islamic University, I work with the Media Team, coordinating creative work across graphic design, video, and digital promotion.',
  ],
  education: 'Darul Huda Islamic University',
  hometown: 'Sitamarhi, Bihar, India',
};

export const awards = [
  {
    title: 'First Prize — Event Videography',
    event: 'Darul Huda Islamic University',
    year: '2026',
  },
  {
    title: 'First Prize — Photography',
    event: 'Sibaq National Arts Fest',
    year: '2026',
  },
];

export const experience = [
  {
    date: 'Current role',
    company: 'Darul Huda Islamic University Media Team',
    role: 'PRO',
    category: 'Professional Role',
    desc: 'Lead and coordinate media activities and creative campaigns. Design graphics and promotional materials, produce and edit videos for institutional events, and contribute to digital communication, creative direction, and visual storytelling.',
  },
  {
    date: '2026',
    company: 'Khayal Arts Fest 2026',
    role: 'Media Chief Controller',
    category: 'Leadership Experience',
    highlight: true,
    desc: 'Oversaw festival media activities, team operations, and creative execution. Coordinated event coverage, promotional content, and digital communication while maintaining a consistent visual presentation.',
  },
  {
    date: 'Previous role',
    company: 'Anjuman-e-Huda',
    role: 'Media Assistant Convener',
    category: 'Professional Role',
    desc: 'Supported media coordination, graphic design, video editing, content production, digital communication, promotional campaigns, and visual storytelling.',
  },
  {
    date: '2026',
    company: 'Inseed Guide School',
    role: 'Graphic Designer & Video Editor',
    category: 'Independent Creative Project',
    desc: 'Designed school promotional posters and an admission advertisement Reel, creating visual content and promotional storytelling to communicate the school’s educational offerings.',
  },
];

export type Project = {
  slug: string; title: string; type: string; year: string; desc: string; tags: string[]; hue: number; image?: string; role?: string;
};

export const projects: Project[] = [
  {
    slug: 'anjuman-e-huda', title: 'Anjuman-e-Huda', type: 'Digital data-entry & management platform', year: '2024 ongoing', hue: 152,
        image: '/projects/anjuman.png',
    desc: 'A digital platform for data entry and management, created for Anjuman-e-Huda.',
    tags: ['Data Entry', 'Digital Management'],
  },
  {
    slug: 'kahaf-fashion', title: 'Kahaf Fashion', type: 'Fashion e-commerce website', year: '2026', hue: 28,
    image: '/projects/kahaffaision.png',
    desc: 'A fashion e-commerce website built using Firebase.',
    tags: ['E-commerce', 'Firebase', 'html', 'css', 'javascript'],
  },
  {
    slug: 'afnan-friends', title: 'Afnan Friends', type: 'Social community platform concept', year: '2020 ongoing', hue: 200,
    image: '/projects/afnan.jpg',
    desc: 'A concept for a digital social community platform.',
    tags: ['Social Community', 'Platform Concept'],
  },
  {
    slug: 'campus-stationery-management', title: 'Campus Stationery Management', type: 'Web Application Development', year: '2025', hue: 45,
    image: '/projects/webofst.png',
    desc: 'A dedicated stationery management website developed for the campus, providing a digital platform to showcase and manage stationery products and related information.',
    tags: ['Web Development', 'Stationery Management', 'Campus Platform', 'Product Management'],
  },
  {
    slug: 'video-visual-storytelling', title: 'Video & Visual Storytelling', type: 'Video & creative media', year: '2023 ongoing', hue: 185,
    image: '/projects/video-visual-storytelling.jpg',
    desc: 'Promotional videos and creative media projects focused on visual storytelling.',
    tags: ['Video Editing', 'Media Production', 'Visual Storytelling'],
  },
  {
    slug: 'chirag', title: 'CHIRAG', type: 'Educational Media & Video Production', year: '2025', hue: 265,
    image: '/projects/chirag poster.jpg',
    role: 'Video Editor',
    desc: 'Producing and editing 10+ long-form educational videos. Led creative video production and contributed to educational storytelling.',
    tags: ['Video Editing', '10+ Long-form Videos', 'Educational Media'],
  },
  {
    slug: 'rahmat-e-alam', title: 'RAHMAT-E-ALAM', type: 'Graphic Design & Media Production', year: '2025 and 2026', hue: 10,
    image: '/projects/rahmat.png',
    role: 'Graphic Designer & Media Creator',
    desc: 'Created promotional posters, videos, and other visual content across 10+ creative projects, contributing to the project’s creative identity and media communication.',
    tags: ['Graphic Design', 'Poster Design', 'Video Production', 'Creative Media'],
  },
  {
    slug: 'nau-nihal', title: 'NAU NIHAL MAAN', type: 'Children’s Book Design & Publishing', year: '2025', hue: 240,
    image: '/projects/naunihal.png',
    role: 'Founder & Children’s Book Creator',
    desc: 'Founded the Nau Nihal Maan project and created a children’s book, contributing to its creative development, visual presentation, and book design.',
    tags: ['Founder', 'Children’s Book', 'Book Design', 'Editorial Layout', 'Creative Publishing'],
  },
  {
    slug: 'payam-e-khaleel', title: 'PAYAM-E-KHALEEL', type: 'Editorial & Magazine Design', year: '2026', hue: 305,
    image: '/projects/payam.png',
    role: 'Magazine Designer',
    desc: 'Working as a designer for Payam-e-Khaleel, a bimonthly magazine associated with Anjuman-e-Huda. Contribute to its visual presentation, editorial layouts, and overall design.',
    tags: ['Magazine Design', 'Editorial Design', 'Bimonthly Publication', 'Anjuman-e-Huda'],
  },
];

export const services = [
  {
    title: 'Web Development',
    tags: ['HTML', 'CSS', 'JavaScript', 'GSAP', 'Firebase'],
    desc: 'I create web experiences and digital platforms, using front-end technologies and Firebase where it fits the project.',
  },
  {
    title: 'Graphic Design',
    tags: ['Adobe Photoshop', 'Posters', 'Branding'],
    desc: 'I design posters, branding, and promotional graphics with a focus on clear visual communication.',
  },
  {
    title: 'Video Editing & Media Production',
    tags: ['Adobe Premiere Pro', 'Video Editing', 'Visual Storytelling'],
    desc: 'I edit video and produce creative media for digital communication and promotional campaigns.',
  },
];

export const tech = [
  { name: 'HTML', duty: 'Web page structure' },
  { name: 'CSS', duty: 'Visual styling and layout' },
  { name: 'JavaScript', duty: 'Interactive web experiences' },
  { name: 'GSAP', duty: 'Web animation' },
  { name: 'Firebase', duty: 'Web app services' },
  { name: 'Google Apps Script', duty: 'Google Workspace automation' },
  { name: 'Adobe Photoshop', duty: 'Graphic design' },
  { name: 'Adobe Premiere Pro', duty: 'Video editing' },
];

export const testimonialStats = [
  { value: 98, suffix: '%', label: 'Client satisfaction' },
  { value: 10, suffix: '+', label: 'Completed projects' },
];

type Testimonial = {
  quote: string;
  name: string;
  role: string;
  initials: string;
  photo?: string;
};

export const testimonials: Testimonial[] = [
  {
    quote: 'Junaid transformed our ideas into creative digital experiences. His attention to detail, design sense, and dedication made the entire process smooth and impressive.',
    name: 'Yousuf Hudawi',
    photo: '/projects/yousuf.jpg',
    role: 'UGC-NET JRF 2026 (Arabic)',
    initials: 'A',
  },
    {
    quote: 'Junaid has a great eye for design and a strong understanding of digital creativity. From designing impactful visuals to developing websites, he consistently delivers quality work with creativity, attention to detail, and dedication.',
    name: 'Swabeeh Musharaf Hudawi',
    photo: '/projects/swabeeh.jpg',
    role: ' Head of Wordcraft Institute',
    initials: 'A',
  },
{
    quote: 'Junaid combines creativity with technical skills exceptionally well. His designs are thoughtful, his work is detail-oriented, and his commitment to delivering quality makes him a valuable creative professional.',
    name: 'FAWAS HUDAWI',
    photo: '/projects/fawas.jpg',
    role: 'Graphic Designer',
    initials: 'A',
  },
];

