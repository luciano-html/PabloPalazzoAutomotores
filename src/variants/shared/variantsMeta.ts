export type VariantId = 'v1' | 'v2' | 'v3' | 'v4' | 'v5';

export interface VariantMeta {
  id: VariantId | 'v0';
  short: string;
  name: string;
  href: string;
  /** track = riel horizontal; stack = slides apilados con transición propia */
  heroMode?: 'track' | 'stack';
  /** los textos del hero entran subiendo y escalonados al cambiar de auto */
  textRise?: boolean;
}

export const VARIANTS: VariantMeta[] = [
  { id: 'v0', short: 'v0', name: 'Diseño actual', href: './' },
  { id: 'v1', short: 'v1', name: 'Noir editorial', href: './v1.html', heroMode: 'stack' },
  { id: 'v2', short: 'v2', name: 'Claridad corporativa', href: './v2.html', heroMode: 'track' },
  { id: 'v3', short: 'v3', name: 'Ingeniería / tech', href: './v3.html', heroMode: 'stack', textRise: true },
  { id: 'v4', short: 'v4', name: 'Premium geométrico', href: './v4.html', heroMode: 'stack' },
  { id: 'v5', short: 'v5', name: 'Flyer Palazzo', href: './v5.html', heroMode: 'track', textRise: true },
];
