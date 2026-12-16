// The posts under pages/posts, read from the props the markdown loader
// (src/post-loader.js) compiles into each one. Server/build-time only.

export interface PostSummary {
    title: string,
    slug: string,
    url: string,
    created: string,
    tags: string[],
    draft: boolean,
}

export const getPosts = (): PostSummary[] => {
    const ctx = require.context('../pages/posts', true, /\.md$/);
    // Absolute imports make webpack list each file twice; keep the relative keys.
    return ctx.keys().filter((key: string) => key.startsWith('./')).map((key: string) => {
        // Create slug from file name
        const slug = key.replace(/^.*[\\\/]/, '').split('.').slice(0, -1).join('.');
        const { title, created, tags, draft } = (ctx(key) as any).default().props;

        return { title, slug, url: `/posts/${slug}/`, created, tags, draft };
    });
};

// Published posts, most recent first.
export const getPublishedPosts = (): PostSummary[] =>
    getPosts()
        .filter(({ draft }) => !draft)
        .sort((a, b) => b.created.localeCompare(a.created));
