export interface TimelineEntry {
  period: string;
  role: string;
  organization: string;
  detail?: string;
  points?: string[];
  url?: string;
}

export interface ServiceEntry {
  venue: string;
  acronym: string;
  years: string;
}

export const education: TimelineEntry[] = [
  // Hidden while applying to additional PhD programs.
  // {
  //   period: 'Sept. 2026 – Present',
  //   role: 'Ph.D. Student, Computer Science',
  //   organization: 'The University of New South Wales',
  //   points: [
  //     'Research interest: Open-World Multimodal Generation',
  //     'Advisors: Huadong Mo, Yuekang Li, Haibo Zhang',
  //   ],
  // },
  {
    period: '2022 – 2024',
    role: 'M.S., Data Science',
    organization: 'The Chinese University of Hong Kong, Shenzhen',
    points: ['First-Class Merit Scholarship, 2023', 'GPA: 3.38/4.0'],
  },
  {
    period: '2018 – 2022',
    role: 'B.S., Computer Science',
    organization: 'Lanzhou University',
    points: [
      'First-Class Scholarship of Lanzhou University (top 3%), 2021',
      'Weighted average score: 85.3/100',
    ],
  },
];

export const experience: TimelineEntry[] = [
  {
    period: '2026 – Present',
    role: 'Research Intern',
    organization: 'Kling AI — Kuaishou Technology',
    url: 'https://kling.ai/',
    detail: 'Controllable video generation and editing.',
  },
  {
    period: '2025 – 2026',
    role: 'Research Assistant',
    organization: 'UNSW Sydney',
    detail: 'Controllable video generation via 3D proxy.',
  },
  {
    period: '2024 – 2025',
    role: 'Algorithm Engineer',
    organization: 'Xiaomi Inc. — AI Lab',
    url: 'https://www.mi.com',
    detail: 'LLMs for structured data understanding with RAG and advanced reasoning.',
  },
  {
    period: '2023 – 2024',
    role: 'Research Intern',
    organization: 'Vivo Communication Technology Co. Ltd.',
    url: 'https://www.vivo.com',
    points: [
      'Video-to-audio generation using DiT with fine-grained multi-modal control.',
      'Digital humans.',
    ],
  },
  {
    period: '—',
    role: 'Kaggle Competitions Expert',
    organization: 'Kaggle',
    url: 'https://www.kaggle.com/bingliangli',
    detail: 'Highest rank: 2,637 / 204,964.',
    points: [
      'Image Matching Challenge 2023 (CVPR 2023 Workshop: Image Matching: Local Features & Beyond), top 8%.',
      'CommonLit Readability Prize, top 2%.',
    ],
  },
];

export const academicService: ServiceEntry[] = [
  {
    venue: 'Neural Information Processing Systems',
    acronym: 'NeurIPS',
    years: '2025, 2026',
  },
  {
    venue: 'IEEE/CVF Conference on Computer Vision and Pattern Recognition',
    acronym: 'CVPR',
    years: '2027',
  },
  {
    venue: 'European Conference on Computer Vision',
    acronym: 'ECCV',
    years: '2026',
  },
  {
    venue: 'International Conference on Learning Representations',
    acronym: 'ICLR',
    years: '2027',
  },
  {
    venue: 'AAAI Conference on Artificial Intelligence',
    acronym: 'AAAI',
    years: '2026',
  },
  {
    venue: 'ACM International Conference on Multimedia',
    acronym: 'ACM MM',
    years: '2023, 2024, 2025',
  },
];
