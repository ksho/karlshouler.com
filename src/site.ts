// Site-wide constants shared by the document head, structured data and sitemap.
export const SITE_URL = 'https://karlshouler.com';
export const SITE_NAME = 'Karl Shouler';
export const DEFAULT_TITLE = 'Karl Shouler – Technology Leader in Philadelphia';
export const DEFAULT_DESCRIPTION = 'Karl Shouler is a technology leader based in Philadelphia. Previously Perpay, Thirty Madison, Curalate, Monetate.';

// 1200x630 card shown when a link to the site is shared.
export const OG_IMAGE = { path: '/og.png', width: 1200, height: 630 };

export const SOCIAL_PROFILES = [
    'https://www.linkedin.com/in/karlshoulerjr/',
    'https://github.com/ksho',
    'https://instagram.com/_ksho',
];

// Page titles other than the homepage read "Page – Karl Shouler".
export const pageTitle = (title: string) => `${title} – ${SITE_NAME}`;

// Absolute, trailing-slashed URL for a route path, matching `trailingSlash` in
// next.config.js so canonical URLs are the ones the site actually serves.
export const absoluteUrl = (path: string) => {
    const clean = path.split(/[?#]/)[0].replace(/\/+$/, '');
    return `${SITE_URL}${clean}/`;
};
