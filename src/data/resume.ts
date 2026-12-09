/**
 * Resume content, rendered by src/pages/resume.astro.
 * Dates are ISO-like strings ("2023-04" or "2019"), formatted by the helpers at the bottom.
 */

export interface Period {
  from: string;
  to?: string;
}

export interface Education {
  degree: string;
  field: string;
  institution: string;
  place: string;
  honours?: string;
  period: Period;
}

export interface Experience {
  title: string;
  company?: string;
  /** Short qualifier shown under or beside the title. */
  context?: string;
  kind: 'work' | 'thesis';
  period: Period;
  bullets: string[];
}

export interface Project {
  title: string;
  year: string;
  summary: string;
}

export interface Publication {
  authors: string;
  year: string;
  title: string;
  journal: string;
  volume: string;
  pages: string;
  doi: string;
}

export interface SkillGroup {
  group: string;
  items: string[];
}

export const person = {
  name: 'Seán Gies',
  tagline: 'Computational neuroscience & machine learning',
  github: 'https://github.com/seang123',
  site: 'https://seang123.github.io',
  /** Shown in the resume header when set. Most resume parsers need an email to create a record. */
  email: 'seanpgies@gmail.com',
  /** City and country, e.g. 'Nijmegen, the Netherlands'. Shown in the resume header when set. */
  location: 'Netherlands',
};

/** Keyword list for recruiters and resume parsers. Keep the terms people would search for. */
export const skills: SkillGroup[] = [
  { group: 'Programming', items: ['Python', 'C', 'Rust', 'JavaScript', 'SQL', 'Bash'] },
  {
    group: 'Machine learning',
    items: ['JAX', 'PyTorch', 'TensorFlow', 'scikit-learn', 'HuggingFace', 'Optax', 'Diffrax'],
  },
  {
    group: 'Scientific computing',
    items: ['NumPy', 'Pandas', 'Polars', 'Matplotlib', 'Jupyter', 'SciPy'],
  },
  {
    group: 'Web',
    items: ['Node.js', 'Vue', 'React', 'HTML/CSS', 'Astro', 'Nginx', 'Docker']
  }
  //{ group: 'Neuroscience data', items: ['fMRI', 'EEG', 'brain–computer interfaces'] },
  //{ group: 'Cloud', items: ['AWS S3', 'Google Cloud Storage'] },
];

export const education: Education[] = [
  {
    degree: 'Research MSc',
    field: 'Computational Neuroscience',
    institution: 'Radboud University / Donders Institute',
    place: 'Nijmegen',
    honours: 'cum laude',
    period: { from: '2020', to: '2022' },
  },
  {
    degree: 'BSc',
    field: 'Artificial Intelligence',
    institution: 'Radboud University',
    place: 'Nijmegen',
    period: { from: '2016', to: '2020' },
  },
];

export const experience: Experience[] = [
  {
    title: 'Research Scientist',
    company: 'Synaptica',
    kind: 'work',
    period: { from: '2023-05', to: '2026-11' },
    bullets: [
      'Published a first author peer-reviewed paper on predicting the functional effect of missense variants in ion-channel genes using a protein language model (ESM).',
      'Developed a JAX library for Markov-model simulation and optimization using black-box optimization algorithms with 100-fold increased throughput over public frameworks.',
      'Developed a biophysical neuron-optimization framework around the Arbor library for fast, GPU-based simulation. Built with AI coding agents (Codex, Claude  Code) allowing \
faster iterative development.',
      'Collaborated on a full-stack web application that serves as a community tool for standardizing reports on genetic mutations.',
      'Worked on a bioinformatics pipeline to extract and combine information across a range of data sources including: Ensembl-VEP, UniProt, ClinVar, LitVar.'
    ],
  },
  {
    title: 'Research Assistant',
    company: 'Donders Institute',
    kind: 'work',
    period: { from: '2020-05', to: '2022-12' },
    bullets: [
      'Collected fMRI data for an ongoing neuroimaging study.',
      'Automated repetitive, time-consuming data entry, cleaning, and transfer tasks.',
      'Produced data reports on the progress of the study.',
    ],
  },
  {
    title: 'Master’s Thesis',
    context: 'Decoding language from the brain',
    kind: 'thesis',
    period: { from: '2021-02', to: '2022-08' },
    bullets: [
      'Trained deep neural networks to generate natural-language captions of NSD/COCO images directly from participants fMRI recordings.',
      'Designed a multi-encoder architecture with separate encoders and a shared language decoder block',
      // 'Trained language models to generate natural-language descriptions of viewed stimuli from brain recordings.',
      // 'Designed dynamic-flow deep neural networks that combine vision and language processing.',
    ],
  },
  {
    title: 'Bachelor’s Thesis',
    context: 'Bayesian adaptive sampling',
    kind: 'thesis',
    period: { from: '2019-09', to: '2020-01' },
    bullets: [
      'Implemented a Bayesian adaptive sampling method for optimal stimulus selection in experiments.',
    ],
  },
];

export const projects: Project[] = [
  {
    title: 'Cloud data pipeline',
    year: '2019',
    summary:
      'Built a pipeline that simplifies storing data across Google Cloud Storage and AWS S3; acted as Scrum master for the team.',
  },
  {
    title: 'Brain–computer interfacing',
    year: '2019',
    summary: 'Recorded real-world EEG data from fellow students and analysed it for a BCI spelling task.',
  },
  {
    title: 'Recommender system',
    year: '2019',
    summary: 'Implemented a recommender system on a large, real-world shopping dataset.',
  },
];

export const publications: Publication[] = [
  {
    authors: 'Gies, S., Alishbayli, A., Tiesinga, P.H.E. et al.',
    year: '2026',
    title: 'Functional effect predictions for ion channel missense variants using a protein language model',
    journal: 'Journal of Human Genetics',
    volume: '71',
    pages: '595–604',
    doi: '10.1038/s10038-026-01484-9',
  },
];

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** "2023-04" → "Apr 2023", "2019" → "2019". */
export function monthYear(date: string): string {
  const [y, m] = date.split('-');
  return m ? `${MONTHS[Number(m) - 1]} ${y}` : y;
}

export const year = (date: string) => date.split('-')[0];

/** Format a period with an en dash, e.g. "Apr 2023 – Nov 2026" or "2016–2020". */
export function formatPeriod(p: Period, style: 'month' | 'year' = 'month'): string {
  const f = style === 'year' ? year : monthYear;
  const from = f(p.from);
  if (!p.to) return `${from} – present`;
  const to = f(p.to);
  if (from === to) return from;
  return style === 'year' ? `${from}–${to}` : `${from} – ${to}`;
}
