/**
 * Projects shown on the home page. Add an `href` (repository, demo or paper) where one exists.
 */

export interface Project {
  title: string;
  description: string;
  /** Short tags such as the main library or language. */
  tags: string[];
  year?: string;
  href?: string;
}

export const projects: Project[] = [
  {
    title: 'Ion-channel variant effect prediction',
    description:
      'A protein language model based classifier that predicts the functional effect of missense variants in ion-channel genes.',
    tags: ['language models'],
    year: '2026',
    href: 'https://doi.org/10.1038/s10038-026-01484-9',
  },
  {
    title: 'Markov-model simulator',
    description:
      'A JAX library for simulating ion-channel Markov models and fitting them with black-box optimization.',
    tags: ['JAX'],
  },
  {
    title: 'Neuron optimization framework',
    description: 'Fits biophysical neuron models using fast, GPU-based simulation in Arbor.',
    tags: ['Arbor', 'GPU'],
  },
  {
    title: 'Decoding language from the brain',
    description:
      'MSc thesis: generating natural-language descriptions of viewed stimuli from brain recordings.',
    tags: ['deep learning', 'fMRI'],
    year: '2022',
  },
];
