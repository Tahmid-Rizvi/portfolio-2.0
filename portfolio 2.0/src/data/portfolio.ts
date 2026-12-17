export interface ExpertiseItem {
  title: string;
  detail: string;
}

export const PORTFOLIO_DATA = {
  fullName: 'Tahmid Tanvir Rizvi',
  brandMarkName: 'TAHMID RIZVI',
  professionalTitle: 'Creative Frontend Engineer',
  secondaryTitle: 'UI/UX Technologist',
  availability: 'Available for Full-time & Freelance',
  status: 'Open to Work',
  location: 'Dhaka, Bangladesh',
  locationShort: 'Dhaka, BD',
  shortIntroduction:
    'Crafting lightning-fast, visually breathtaking web experiences — where clean code meets serene lavender aesthetics.',
  primaryCta: 'View Projects',
  secondaryCta: "Let's Talk",
  achievements: {
    years: '04+',
    yearsTitle: 'Years of Mastery',
    yearsSubtitle: 'Frontend Architecture & Web Craft',
    projects: '35+',
    projectsTitle: 'Projects Shipped',
    projectsSubtitle: 'High Impact & Seamless Digital UX',
  },
  skills: [
    'HTML5',
    'CSS3',
    'JavaScript',
    'React',
    'Figma',
    'Premiere Pro',
    'Photoshop',
    'GSAP',
  ],
  expertise: [
    { title: 'UI/UX Craftsman', detail: 'Design Systems' },
    { title: 'Video Editing', detail: 'Motion & 4KFX' },
    { title: '60 FPS Motion', detail: 'GSAP Dynamics' },
    { title: 'AI Photo Editing', detail: 'GenArt & Retouch' },
    { title: 'Clean Code', detail: 'Modular & Scalable' },
    { title: 'Visual Direction', detail: 'Brand & Creative' },
  ] satisfies ExpertiseItem[],
  contact: {
    email: 'rizvitahmid04@gmail.com',
    whatsappDisplay: '01402643072',
    whatsappUrl: 'https://wa.me/8801402643072',
    instagramHandle: '@tahmidrizvi9',
    instagramUrl: 'https://instagram.com/tahmidrizvi9',
    githubLabel: 'GitHub',
  },
} as const;
