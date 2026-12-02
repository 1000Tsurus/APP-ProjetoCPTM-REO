export const COLOR = {
  bg: '#F6F3EF',
  panel: '#FFFFFF',
  panelAlt: '#FAF8F6',
  line: '#D9D1CB',
  control: '#8B7D76',
  red: '#A9112B',
  redTint: '#F9E8EB',
  redDark: '#8B1429',
  redDeep: '#621022',
  brandGray: '#707173', // cinza do logo CPTM
  amber: '#705000', // aviso (offline, pendências)
  amberTint: '#FFF5C2',
  amberLine: '#EEDC8A',
  green: '#20632E', // ok / sucesso
  greenTint: '#E3F2E5',
  greenLine: '#B9DDBE',
  blue: '#1351B4', // informativo / ação secundária
  blueTint: '#DBE8FB',
  text: '#241F1D',
  textDim: '#524943',
  textFaint: '#605650',
} as const;

export const RADIUS = { field: 10, panel: 16 } as const;

export const SPACE = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24 } as const;

export const FONT_SIZE = { title: 28, section: 21, base: 18, small: 16, caption: 14 } as const;
export const FONT_CODE = 'monospace';

// Altura mínima de toque em pontos, com espaço para o texto crescer.
export const MIN_TOUCH = 56;
export const PAGE_WIDTH = 640;

export type Tone = 'ok' | 'info' | 'warn' | 'danger' | 'neutro';
