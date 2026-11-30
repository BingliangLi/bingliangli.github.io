export type PublicationTopic = '3d-story' | 'multimodal-gen' | 'perception';

export interface Author {
  name: string;
  self?: boolean;
  equal?: boolean;
}

export interface Publication {
  id: string;
  title: string;
  shortName: string;
  authors: Author[];
  venueShort: string;
  venueFull: string;
  year: number;
  firstAuthor: boolean;
  topics: PublicationTopic[];
  summary: string;
  paperUrl: string;
  paperLabel: string;
  projectUrl: string;
  projectLabel: string;
  teaser: {
    src: string;
    alt: string;
    kind: 'photo' | 'diagram';
  };
  bibtex: string;
}

export const publications: Publication[] = [
  {
    id: 'look-before-move',
    shortName: 'Look-Before-Move',
    title: 'Look-Before-Move: Narrative-Grounded World Visual Attention in Dynamic 3D Story Worlds',
    authors: [
      { name: 'Jiaming Bian' },
      { name: 'Bingliang Li', self: true },
      { name: 'Yuehao Wu' },
      { name: 'Pichao Wang' },
      { name: 'Zhi Wang' },
      { name: 'Hailan Ma' },
      { name: 'Huadong Mo' },
      { name: 'Zhenhong Sun' },
    ],
    venueShort: 'NeurIPS',
    venueFull: 'Neural Information Processing Systems (NeurIPS)',
    year: 2026,
    firstAuthor: false,
    topics: ['3d-story'],
    summary:
      'Separates narrative observation specification from camera motion execution via Semantic Observation Contracts, Monte Carlo Viewpoint Search, and Semantic Trajectory Grounding.',
    paperUrl: 'https://arxiv.org/abs/2606.26964',
    paperLabel: 'arXiv',
    projectUrl: 'https://engineeringai-lab.github.io/Look-Before-Move/',
    projectLabel: 'Project',
    teaser: {
      src: '/images/papers/look-before-move.webp',
      alt: 'Cutaway 3D evening story world showing dual camera frustums and a smooth planned camera trajectory',
      kind: 'photo',
    },
    bibtex: `@inproceedings{bian2026lookbeforemove,
  title     = {Look-Before-Move: Narrative-Grounded World Visual Attention in Dynamic 3D Story Worlds},
  author    = {Bian, Jiaming and Li, Bingliang and Wu, Yuehao and Wang, Pichao and Wang, Zhi and Ma, Hailan and Mo, Huadong and Sun, Zhenhong},
  booktitle = {Advances in Neural Information Processing Systems (NeurIPS)},
  year      = {2026},
  eprint    = {2606.26964},
  archivePrefix = {arXiv},
  url       = {https://arxiv.org/abs/2606.26964}
}`,
  },
  {
    id: 'storyblender',
    shortName: 'StoryBlender',
    title: 'StoryBlender: Inter-Shot Consistent and Editable 3D Storyboard with Spatial-temporal Dynamics',
    authors: [
      { name: 'Bingliang Li', self: true },
      { name: 'Zhenhong Sun' },
      { name: 'Jiaming Bian' },
      { name: 'Yuehao Wu' },
      { name: 'Yifu Wang' },
      { name: 'Hongdong Li' },
      { name: 'Yatao Bian' },
      { name: 'Huadong Mo' },
      { name: 'Daoyi Dong' },
    ],
    venueShort: 'ECCV',
    venueFull: 'European Conference on Computer Vision (ECCV)',
    year: 2026,
    firstAuthor: true,
    topics: ['3d-story', 'multimodal-gen'],
    summary:
      'A hierarchical multi-agent 3D storyboarding system with a continuity memory graph and engine-verified reflection loop for editable, inter-shot consistent scenes.',
    paperUrl: 'https://eccv.ecva.net/virtual/2026/poster/5298',
    paperLabel: 'ECCV',
    projectUrl: 'https://engineeringai-lab.github.io/StoryBlender/',
    projectLabel: 'Project',
    teaser: {
      src: '/images/papers/storyblender.webp',
      alt: 'StoryBlender overview comparing 2D diffusion, manual 3D workflows, and hierarchical multi-agent 3D storyboards across Casablanca scenes',
      kind: 'diagram',
    },
    bibtex: `@inproceedings{li2026storyblender,
  title     = {StoryBlender: Inter-Shot Consistent and Editable 3D Storyboard with Spatial-temporal Dynamics},
  author    = {Li, Bingliang and Sun, Zhenhong and Bian, Jiaming and Wu, Yuehao and Wang, Yifu and Li, Hongdong and Bian, Yatao and Mo, Huadong and Dong, Daoyi},
  booktitle = {European Conference on Computer Vision (ECCV)},
  year      = {2026},
  eprint    = {2604.03315},
  archivePrefix = {arXiv},
  url       = {https://eccv.ecva.net/virtual/2026/poster/5298}
}`,
  },
  {
    id: 'tri-ergon',
    shortName: 'Tri-Ergon',
    title: 'Tri-Ergon: Fine-grained Video-to-Audio Generation with Multi-modal Conditions and LUFS Control',
    authors: [
      { name: 'Bingliang Li', self: true },
      { name: 'Fengyu Yang' },
      { name: 'Yuxin Mao' },
      { name: 'Qingwen Ye' },
      { name: 'Hongkai Chen' },
      { name: 'Yiran Zhong' },
    ],
    venueShort: 'AAAI',
    venueFull: 'AAAI Conference on Artificial Intelligence (AAAI)',
    year: 2025,
    firstAuthor: true,
    topics: ['multimodal-gen'],
    summary:
      'Diffusion Transformer video-to-audio model synthesizing 44.1 kHz stereo audio up to 60 seconds with combined visual, textual, auditory prompts and per-channel LUFS loudness control.',
    paperUrl: 'https://ojs.aaai.org/index.php/AAAI/article/view/32487',
    paperLabel: 'AAAI',
    projectUrl: 'https://tri-ergon.github.io/Tri-Ergon/',
    projectLabel: 'Project',
    teaser: {
      src: '/images/papers/tri-ergon.webp',
      alt: 'Tri-Ergon architecture diagram showing multi-modal prompting, stereo LUFS loudness control, timing embeddings, and DiT diffusion backbone',
      kind: 'diagram',
    },
    bibtex: `@inproceedings{li2025triergon,
  title     = {Tri-Ergon: Fine-grained Video-to-Audio Generation with Multi-modal Conditions and LUFS Control},
  author    = {Li, Bingliang and Yang, Fengyu and Mao, Yuxin and Ye, Qingwen and Chen, Hongkai and Zhong, Yiran},
  booktitle = {Proceedings of the AAAI Conference on Artificial Intelligence (AAAI)},
  year      = {2025},
  eprint    = {2412.20378},
  archivePrefix = {arXiv},
  url       = {https://ojs.aaai.org/index.php/AAAI/article/view/32487}
}`,
  },
  {
    id: 'mp-hoi',
    shortName: 'MP-HOI',
    title: 'Open-World Human-Object Interaction Detection via Multi-modal Prompts',
    authors: [
      { name: 'Jie Yang', equal: true },
      { name: 'Bingliang Li', self: true, equal: true },
      { name: 'Ailing Zeng' },
      { name: 'Lei Zhang' },
      { name: 'Ruimao Zhang' },
    ],
    venueShort: 'CVPR',
    venueFull: 'IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)',
    year: 2024,
    firstAuthor: true,
    topics: ['perception'],
    summary:
      'Integrates textual descriptions and visual exemplars for open-world HOI detection, backed by the unified Magic-HOI dataset (186K images) and synthetic SynHOI dataset (100K images).',
    paperUrl: 'https://openaccess.thecvf.com/content/CVPR2024/html/Yang_Open-World_Human-Object_Interaction_Detection_via_Multi-modal_Prompts_CVPR_2024_paper.html',
    paperLabel: 'CVF',
    projectUrl: 'https://mp-hoi.github.io/',
    projectLabel: 'Project',
    teaser: {
      src: '/images/papers/mp-hoi.webp',
      alt: 'MP-HOI framework diagram with feature encoders, sequential human-object decoders, and CLIP multi-modal prompt predictor',
      kind: 'diagram',
    },
    bibtex: `@inproceedings{yang2024mphoi,
  title     = {Open-World Human-Object Interaction Detection via Multi-modal Prompts},
  author    = {Yang, Jie and Li, Bingliang and Zeng, Ailing and Zhang, Lei and Zhang, Ruimao},
  booktitle = {Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)},
  year      = {2024},
  eprint    = {2406.07221},
  archivePrefix = {arXiv},
  url       = {https://openaccess.thecvf.com/content/CVPR2024/html/Yang_Open-World_Human-Object_Interaction_Detection_via_Multi-modal_Prompts_CVPR_2024_paper.html}
}`,
  },
  {
    id: 'freeman',
    shortName: 'FreeMan',
    title: 'FreeMan: Towards Benchmarking 3D Human Pose Estimation under Real-World Conditions',
    authors: [
      { name: 'Jiong Wang', equal: true },
      { name: 'Fengyu Yang', equal: true },
      { name: 'Bingliang Li', self: true },
      { name: 'Wenbo Gou' },
      { name: 'Danqi Yan' },
      { name: 'Ailing Zeng' },
      { name: 'Yijun Gao' },
      { name: 'Junle Wang' },
      { name: 'Yanqing Jing' },
      { name: 'Ruimao Zhang' },
    ],
    venueShort: 'CVPR',
    venueFull: 'IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)',
    year: 2024,
    firstAuthor: false,
    topics: ['perception', '3d-story'],
    summary:
      'Large-scale multi-view real-world 3D human pose benchmark captured across 8 synchronized smartphone viewpoints, totaling 11M+ frames and 8,000 sequences.',
    paperUrl:
      'https://openaccess.thecvf.com/content/CVPR2024/html/Wang_FreeMan_Towards_Benchmarking_3D_Human_Pose_Estimation_under_Real-World_Conditions_CVPR_2024_paper.html',
    paperLabel: 'CVF',
    projectUrl: 'https://wangjiongw.github.io/freeman/',
    projectLabel: 'Project',
    teaser: {
      src: '/images/papers/freeman.webp',
      alt: 'Eight synchronized outdoor basketball-court camera views paired with reconstructed 3D human skeleton pose from FreeMan',
      kind: 'photo',
    },
    bibtex: `@inproceedings{wang2024freeman,
  title     = {FreeMan: Towards Benchmarking 3D Human Pose Estimation under Real-World Conditions},
  author    = {Wang, Jiong and Yang, Fengyu and Li, Bingliang and Gou, Wenbo and Yan, Danqi and Zeng, Ailing and Gao, Yijun and Wang, Junle and Jing, Yanqing and Zhang, Ruimao},
  booktitle = {Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)},
  year      = {2024},
  url       = {https://openaccess.thecvf.com/content/CVPR2024/html/Wang_FreeMan_Towards_Benchmarking_3D_Human_Pose_Estimation_under_Real-World_Conditions_CVPR_2024_paper.html}
}`,
  },
  {
    id: 'dance-with-you',
    shortName: 'Dance with You',
    title: 'Dance with You: The Diversity Controllable Dancer Generation via Diffusion Models',
    authors: [
      { name: 'Siyue Yao', equal: true },
      { name: 'Mingjie Sun', equal: true },
      { name: 'Bingliang Li', self: true },
      { name: 'Fengyu Yang' },
      { name: 'Junle Wang' },
      { name: 'Ruimao Zhang' },
    ],
    venueShort: 'ACM MM',
    venueFull: 'ACM International Conference on Multimedia (ACM MM)',
    year: 2023,
    firstAuthor: false,
    topics: ['multimodal-gen'],
    summary:
      'Introduces diversity-controllable partner dancer synthesis via diffusion models (DanY) alongside the AIST-M multi-dancer 3D SMPL dataset.',
    paperUrl: 'https://dl.acm.org/doi/10.1145/3581783.3612046',
    paperLabel: 'ACM',
    projectUrl: 'https://github.com/JJessicaYao/AIST-M-Dataset',
    projectLabel: 'Dataset & Code',
    teaser: {
      src: '/images/papers/dance-with-you.webp',
      alt: 'Comparison of music-driven single dancer generation versus DanY controllable partner dancer generation with 3D SMPL figures',
      kind: 'diagram',
    },
    bibtex: `@inproceedings{yao2023dancewithyou,
  title     = {Dance with You: The Diversity Controllable Dancer Generation via Diffusion Models},
  author    = {Yao, Siyue and Sun, Mingjie and Li, Bingliang and Yang, Fengyu and Wang, Junle and Zhang, Ruimao},
  booktitle = {Proceedings of the 31st ACM International Conference on Multimedia (ACM MM)},
  year      = {2023},
  doi       = {10.1145/3581783.3612046},
  url       = {https://dl.acm.org/doi/10.1145/3581783.3612046}
}`,
  },
];

export const publicationFilters = [
  { id: 'all', label: 'All papers' },
  { id: 'first-author', label: 'First author' },
  { id: '3d-story', label: '3D & Story Worlds' },
  { id: 'multimodal-gen', label: 'Multimodal Generation' },
  { id: 'perception', label: 'Perception & Benchmarks' },
] as const;
