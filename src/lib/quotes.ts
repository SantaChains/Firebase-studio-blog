export interface Quote {
  id: number;
  author: string;
  quote?: string;
  hint: string;
}

export const initialQuotes: Quote[] = [
  {
    id: 1,
    author: 'Kawabata',
    hint: 'A chill, distant moon.',
  },
  {
    id: 2,
    author: 'Kawabata',
    hint: 'The scent of rain on dry earth.',
  },
  {
    id: 3,
    author: 'Kawabata',
    hint: 'Silence, broken by a single cicada.',
  },
  {
    id: 4,
    author: 'Kawabata',
    hint: 'Velvet moss on an old stone.',
  },
  {
    id: 5,
    author: 'Kawabata',
    hint: 'The fleeting warmth of tea.',
  },
  {
    id: 6,
    author: 'Kawabata',
    hint: 'Shadows stretching in the late afternoon.',
  },
];
