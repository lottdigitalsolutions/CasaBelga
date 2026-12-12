export interface LbPhoto {
  full: string;
  thumb: string;
  w: number;
  h: number;
  label: string;
  sub?: string;
}

export interface PageData {
  lang: 'pt' | 'en' | 'es';
  photos: {
    all: LbPhoto[];
    cats: { name: string; photos?: LbPhoto[]; rooms?: { name: string; info: string[]; photos: LbPhoto[] }[] }[];
    condo: LbPhoto[];
    spots: Record<string, LbPhoto>;
  };
  cal: {
    months: string[];
    short: string[];
    week: string[];
    peak: string;
    prev: string;
    next: string;
    booked: string;
    of: string;
    wa: [string, string, string];
    msgDates: string;
    msgGeneric: string;
    error: string;
    loading: string;
  };
}

export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
