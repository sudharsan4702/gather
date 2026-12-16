import { useEffect } from 'react';

const DEFAULT_TITLE = 'Catane Gather — Digital Event Invitations & RSVPs';
const DEFAULT_DESCRIPTION =
  'Create mobile-first digital invitations for weddings, dinners, birthdays, and celebrations. Instant RSVPs, schedules, maps, QR codes, and photo walls in one link.';
const DEFAULT_ROBOTS = 'index, follow';

const setMetaTag = (attr, key, value) => {
  if (!value) return;
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', value);
};

export const useDocumentMeta = ({ title, description, robots } = {}) => {
  useEffect(() => {
    const resolvedTitle = title || DEFAULT_TITLE;
    const resolvedDesc = description || DEFAULT_DESCRIPTION;
    const resolvedRobots = robots || DEFAULT_ROBOTS;

    document.title = resolvedTitle;
    setMetaTag('name', 'description', resolvedDesc);
    setMetaTag('name', 'robots', resolvedRobots);
    setMetaTag('property', 'og:title', resolvedTitle);
    setMetaTag('property', 'og:description', resolvedDesc);
    setMetaTag('name', 'twitter:title', resolvedTitle);
    setMetaTag('name', 'twitter:description', resolvedDesc);

    return () => {
      document.title = DEFAULT_TITLE;
      setMetaTag('name', 'description', DEFAULT_DESCRIPTION);
      setMetaTag('name', 'robots', DEFAULT_ROBOTS);
      setMetaTag('property', 'og:title', DEFAULT_TITLE);
      setMetaTag('property', 'og:description', DEFAULT_DESCRIPTION);
      setMetaTag('name', 'twitter:title', DEFAULT_TITLE);
      setMetaTag('name', 'twitter:description', DEFAULT_DESCRIPTION);
    };
  }, [title, description, robots]);
};
