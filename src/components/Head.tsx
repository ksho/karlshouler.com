import * as React from 'react';
import NextHead from 'next/head';
import { useRouter } from 'next/router';

import {
    DEFAULT_DESCRIPTION,
    DEFAULT_TITLE,
    OG_IMAGE,
    SITE_NAME,
    SITE_URL,
    SOCIAL_PROFILES,
    absoluteUrl,
} from 'src/site';

interface Article {
    // ISO date (YYYY-MM-DD) the post was published.
    published: string;
}

interface IOwnProps {
    title?: string;
    description?: string;
    noIndex?: boolean;
    // Overrides the canonical URL for a page served at more than one path.
    canonicalPath?: string;
    // Set on posts; switches the page to og:type=article and adds BlogPosting data.
    article?: Article;
}

const PERSON = {
    '@type': 'Person',
    '@id': `${SITE_URL}/#person`,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    jobTitle: 'Technology Leader',
    description: DEFAULT_DESCRIPTION,
    address: {
        '@type': 'PostalAddress',
        addressLocality: 'Philadelphia',
        addressRegion: 'PA',
        addressCountry: 'US',
    },
    sameAs: SOCIAL_PROFILES,
};

// WebSite gives Google the site name to show above results; Person ties the
// site to the social profiles.
const HOME_JSON_LD = {
    '@context': 'https://schema.org',
    '@graph': [
        {
            '@type': 'WebSite',
            '@id': `${SITE_URL}/#website`,
            name: SITE_NAME,
            url: `${SITE_URL}/`,
            publisher: { '@id': PERSON['@id'] },
        },
        PERSON,
    ],
};

const articleJsonLd = (title: string, description: string, url: string, article: Article) => ({
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: title,
    description,
    datePublished: article.published,
    url,
    mainEntityOfPage: url,
    author: { '@type': 'Person', '@id': PERSON['@id'], name: SITE_NAME, url: `${SITE_URL}/` },
});

// "<" is escaped so no string value can close the script tag.
const jsonLdHtml = (data: object) => ({ __html: JSON.stringify(data).replace(/</g, '\\u003c') });

export default function Head({ title, description = DEFAULT_DESCRIPTION, noIndex = false, canonicalPath, article }: IOwnProps) {
    const { asPath } = useRouter();
    const url = absoluteUrl(canonicalPath || asPath);
    const isHome = url === `${SITE_URL}/`;
    const fullTitle = title || DEFAULT_TITLE;
    // Shared links already show the site name, so cards carry the bare page title.
    const cardTitle = title ? title.replace(` – ${SITE_NAME}`, '') : DEFAULT_TITLE;
    const image = `${SITE_URL}${OG_IMAGE.path}`;

    return (
        <NextHead>
            <meta charSet="utf-8" />
            <title>{ fullTitle }</title>
            <meta name="author" content={SITE_NAME} />
            <meta name="description" content={ description } />
            { noIndex
                // Keeps the page out of search results, caches, and snippets.
                ? <meta name="robots" content="noindex, nofollow, noarchive, nosnippet, noimageindex" />
                : <link rel="canonical" href={url} />
            }
            <meta name="viewport" content="width=device-width, initial-scale=1" />

            <meta property="og:site_name" content={SITE_NAME} />
            <meta property="og:title" content={ cardTitle } />
            <meta property="og:description" content={ description } />
            <meta property="og:type" content={ article ? 'article' : 'website' } />
            <meta property="og:url" content={url} />
            <meta property="og:locale" content="en_US" />
            <meta property="og:image" content={image} />
            <meta property="og:image:width" content={String(OG_IMAGE.width)} />
            <meta property="og:image:height" content={String(OG_IMAGE.height)} />
            <meta property="og:image:alt" content={SITE_NAME} />
            { article && <meta property="article:published_time" content={article.published} /> }
            { article && <meta property="article:author" content={SITE_NAME} /> }
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={ cardTitle } />
            <meta name="twitter:description" content={ description } />
            <meta name="twitter:image" content={image} />

            {/* Google wants a favicon in a multiple of 48px; the 192px one covers that. */}
            <link rel="icon" href="/favicon.ico" sizes="48x48" />
            <link rel="icon" type="image/png" sizes="192x192" href="/android-chrome-192x192.png" />
            <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
            <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
            <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
            <link rel="manifest" href="/site.webmanifest" />

            { isHome && !noIndex &&
                <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(HOME_JSON_LD)} />
            }
            { article && !noIndex &&
                <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(articleJsonLd(cardTitle, description, url, article))} />
            }
        </NextHead>
    );
}
