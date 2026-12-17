import { useEffect } from 'react';

export const EASE_OUT = [0.23, 1, 0.32, 1] as const;
export const EASE_IN = [0.55, 0, 1, 0.45] as const;

/** Sets the document title in the page's own words. */
export function useTitle(title: string) {
  useEffect(() => {
    document.title = title === 'home' ? 'Fair Security & Logistics Services | Security guards across Bangladesh' : `${title} | Fair Security & Logistics Services`;
  }, [title]);
}

/** One number style for every count on the site: 2695 reads as 2,695. */
export const fmt = new Intl.NumberFormat('en-US');
