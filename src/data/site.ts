export interface Advisor {
  name: string;
  role?: string;
  url: string;
}

export interface SocialLink {
  id: 'email' | 'scholar' | 'github' | 'kaggle' | 'cv';
  label: string;
  ariaLabel: string;
  href: string;
  external?: boolean;
}

export const site = {
  name: 'Bingliang Li',
  monogram: 'BL',
  siteTitle: 'Bingliang Li - Homepage',
  description:
    'Homepage of Bingliang Li, research intern at Kling AI (Kuaishou), working on open-world multimodal perception and generation across video, 3D storyboards, and audio.',
  url: 'https://bingliangli.github.io',
  role: 'Research Intern',
  affiliation: 'Kling AI, Kuaishou',
  // Hidden while applying to additional PhD programs.
  // role: 'Incoming PhD Student',
  // affiliation: 'University of New South Wales (UNSW)',
  // location: 'Sydney / Shenzhen',
  // advisors: [
  //   {
  //     name: 'Prof. Huadong Mo',
  //     url: 'https://www.unsw.edu.au/staff/huadong-mo',
  //   },
  //   {
  //     name: 'Dr. Yuekang Li',
  //     role: 'Joint',
  //     url: 'https://www.unsw.edu.au/staff/yuekang-li',
  //   },
  //   {
  //     name: 'Prof. Haibo Zhang',
  //     role: 'Secondary',
  //     url: 'https://www.unsw.edu.au/staff/haibo-zhang',
  //   },
  // ] as Advisor[],
  email: 'bing.liang.li@outlook.com',
  phone: '+86-158-3396-1561',
  phoneHref: 'tel:+8615833961561',
  wechat: 'lbingl1561',
  avatar: '/images/profile.jpg',
  avatarAlt: 'Portrait of Bingliang Li outdoors among sunlit autumn pine and golden larch trees',
  mastersAdvisor: {
    name: 'Prof. Ruimao Zhang',
    url: 'http://www.zhangruimao.site/',
  },
  researchAreas: [
    'Video Generation & Editing',
    '3D Storyboards & World Models',
    'Video-to-Audio Synthesis',
    'Open-World Perception',
  ],
  links: [
    {
      id: 'scholar',
      label: 'Google Scholar',
      ariaLabel: 'Bingliang Li on Google Scholar',
      href: 'https://scholar.google.com/citations?user=fnZiWhMAAAAJ&hl',
      external: true,
    },
    {
      id: 'github',
      label: 'GitHub',
      ariaLabel: 'Bingliang Li on GitHub',
      href: 'https://github.com/BingliangLi',
      external: true,
    },
    {
      id: 'kaggle',
      label: 'Kaggle',
      ariaLabel: 'Bingliang Li on Kaggle',
      href: 'https://www.kaggle.com/BingliangLi',
      external: true,
    },
    {
      id: 'cv',
      label: 'Curriculum Vitae',
      ariaLabel: 'View Curriculum Vitae',
      href: '/cv/',
      external: false,
    },
  ] as SocialLink[],
  // Keep w=300 to match the long-running AcademicPages embed; the frame below
  // sizes exactly to that native width so the eastern map edge is never clipped.
  visitorMapSrc:
    'https://mapmyvisitors.com/map.js?cl=5a7d7c&w=300&t=tt&d=vqpfuHPN4SRXJYZrsJjwPsNqPT96rfjntKKjp42hh_4&co=f6f4ef&cmo=226e75&cmn=c9543d&ct=57534e',
  visitorMapWidth: 300,
};
