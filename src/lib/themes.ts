
export type Theme = {
  name: string;
  label: string;
  colors: {
    primary: string;
    accent: string;
    background: string;
  };
};

export const themes: Theme[] = [
  {
    name: 'default',
    label: 'Default',
    colors: {
      primary: '210 39% 52%',
      accent: '270 39% 52%',
      background: '211 43% 91%',
    },
  },
  {
    name: 'ocean',
    label: 'Ocean Breeze',
    colors: {
      primary: '200 80% 50%',
      accent: '25 95% 53%',
      background: '205 50% 92%',
    },
  },
  {
    name: 'sunset',
    label: 'Sunset',
    colors: {
      primary: '350 75% 55%',
      accent: '30 90% 50%',
      background: '20 40% 90%',
    },
  },
];
