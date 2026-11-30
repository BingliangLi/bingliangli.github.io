export interface NewsPaperLink {
  id: string;
  label: string;
}

export interface NewsItem {
  date: string;
  venue?: string;
  text: string;
  papers?: NewsPaperLink[];
  highlight?: boolean;
}

export const newsItems: NewsItem[] = [
  {
    date: '2026',
    venue: 'NeurIPS',
    text: 'Look-Before-Move was accepted to NeurIPS 2026.',
    papers: [{ id: 'look-before-move', label: 'Look-Before-Move' }],
    highlight: true,
  },
  {
    date: '2026',
    venue: 'ECCV',
    text: 'StoryBlender was accepted to ECCV 2026 — finished at home, literally and proudly, on a single RTX 4070 SUPER.',
    papers: [{ id: 'storyblender', label: 'StoryBlender' }],
    highlight: true,
  },
  {
    date: '2025',
    venue: 'AAAI',
    text: 'Tri-Ergon was accepted to AAAI 2025 (work completed during my research internship at vivo).',
    papers: [{ id: 'tri-ergon', label: 'Tri-Ergon' }],
  },
  {
    date: '2024',
    venue: 'CVPR',
    text: 'Two papers — MP-HOI and FreeMan — were accepted to CVPR 2024.',
    papers: [
      { id: 'mp-hoi', label: 'MP-HOI' },
      { id: 'freeman', label: 'FreeMan' },
    ],
  },
  {
    date: '2023',
    venue: 'ACM MM',
    text: 'Dance with You was accepted to ACM Multimedia 2023.',
    papers: [{ id: 'dance-with-you', label: 'Dance with You' }],
  },
];
