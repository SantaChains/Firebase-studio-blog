export interface Quote {
  id: number;
  author: string;
  quote?: string;
  hint: string;
}

export const initialQuotes: Quote[] = [
  {
    id: 1,
    author: 'Yasunari Kawabata',
    hint: 'A chill, distant moon.',
  },
  {
    id: 2,
    author: 'Yasunari Kawabata',
    hint: 'The scent of rain on dry earth.',
  },
  {
    id: 3,
    author: 'Yasunari Kawabata',
    hint: 'Silence, broken by a single cicada.',
  },
  {
    id: 4,
    author: 'Yasunari Kawabata',
    hint: 'Velvet moss on an old stone.',
  },
  {
    id: 5,
    author: 'Yasunari Kawabata',
    hint: 'The fleeting warmth of tea.',
  },
  {
    id: 6,
    author: 'Yasunari Kawabata',
    hint: 'Shadows stretching in the late afternoon.',
  },
];
