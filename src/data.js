export const contactLinks = [
  { label: 'email', href: 'mailto:wenyeong21@gmail.com' },
  { label: 'writing', href: '#/blog' },
  { label: 'linkedin', href: 'https://www.linkedin.com/in/wen-yeong-lee-979a01256/' },
  { label: 'github', href: 'https://github.com/harvestingmoon' },
  { label: 'researchgate', href: 'https://www.researchgate.net/scientific-contributions/Wen-Yeong-Lee-2370994847' },
  { label: 'x', href: 'https://x.com/allAboutPie' },
];

export const mentors = [
  {
    id: 1,
    name: 'Tan Puay Siang and Kian Sing',
    org: 'DSTA',
    note: 'For giving me complete autonomy (and a team) to lead my own project and showcase it in NDP 2023, allowing me to showcase my work to top defence officials CE and also allowing me to interact with people like the Chief Defence Scientist.',
  },
  {
    id: 2,
    name: 'Darren Tan',
    org: 'NVIDIA AI Technology Center',
    note: 'For giving me the opportunity to write my first research paper, introducing me to the world of research, and letting me try out the NeMo stack.',
  },
  {
    id: 3,
    name: 'Zilu Wang',
    org: 'TikTok',
    note: 'For completely believing in me, encouraging me to make full use of AI agents and also allowing me to produce stuff that has impacted billions of people worldwide. Allowing me to participate in different projects to gain maximum exposure and experience. Also an extremely approachable mentor :)',
  },
  {
    id: 4,
    name: 'Rachel Deng',
    org: 'TikTok',
    note: 'Even though I was only a project management intern, I was given the task to explore and play around with different SOTA models, very supportive of my interests and encouraged me to go different teams too',
  },
  {
    id: 5,
    name: 'Haniffa',
    org: 'Ministry Of Manpower',
    note: 'Giving me the opportunity to join the AIBots team at MOM, allowing me to explore different ML techniques to solve issues within the agency',
  },
];

export const research = [
  {
    id: 1,
    title: 'The FFT Was Optional: Replacing Evo 2\'s Convolutions with Linear-Time Recurrence',
    venue: 'Accepted, ACML 2026 (not in proceedings)',
    authors: 'Wen Yeong Lee (sole author)',
    link: '/papers/fft.pdf',
  },
  {
    id: 2,
    title: 'SkipFold: Test-Time Dynamic Depth for Scalable Biomolecular Inference',
    venue: 'ICAANN 2026',
    authors: 'Wen Yeong Lee, Darren Tan, Ian McLoughlin, Aik Beng Ng, Zhengkui Wang, Simon See',
    link: '/papers/skipfold.pdf',
  },
];

export const internships = [
  {
    id: 1,
    role: 'Machine Learning Engineer Intern',
    org: 'TikTok, Search Algorithms and Tako Team',
    period: 'June 2025 – Feb 2026',
  },
 {
    id: 2,
    role: 'Project Management Intern',
    org: 'TikTok, Trust & Safety',
    period: 'January 2025 – June 2026',
  },
   {
    id: 3,
    role: 'AI Intern',
    org: 'Ministry of Manpower, OSHD',
    period: 'June 2024 – August 2024',
  },
  {
    id: 4,
    role: 'Computer Vision Intern',
    org: 'DSTA',
    period: '2023',
  },
];

export const interestsText = 'My interest in machine learning mainly lies in model efficiency like writing different kernels as well as exploring various different types of model architectures. I also enjoy various stuff like badminton (thx to my mum for introducing it to me at such a young age), football, running, cooking, travelling and food in general :)'; ;

export const projects = [
  {
    id: 1,
    title: 'Flash-Attention in Metal-cpp',
    desc: 'Architected a custom FlashAttention forward pass in metal-cpp using raw MSL kernels. Optimized memory bandwidth and compute utilization for Apple Silicon , 3.8× faster than MLX, 82× faster than PyTorch at 2048 tokens.',
  },
  {
    id: 2,
    title: 'Person Re-Identification System',
    desc: 'Constructed a multithreaded tracking system leveraging YOLO-NAS and a CTL model with ResNet-50 backbone for cross-camera identity matching 98% accuracy, multithreaded execution.',
  },
  {
    id: 3,
    title: 'OBrainRot',
    desc: 'Full-stack AI automation pipeline generating automated video content using Llama 3.3, VADER sentiment analysis, Coqui xTTSv2, and FFmpeg (116+ stars) on GitHub, Dockerized implementation.',
  },
];

