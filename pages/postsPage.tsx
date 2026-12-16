import React from 'react'
import Link from 'next/link';
import styled from 'styled-components';

import PageContainer from 'src/components/PageContainer';
import { getPublishedPosts, PostSummary } from 'src/posts';
import { pageTitle } from 'src/site';

const DESCRIPTION = 'Writing by Karl Shouler on startups, growing engineering teams, photography, and personal finance.';

interface IOwnState {
    posts: PostSummary[],
    children: React.ReactNode,
}

export default class Posts extends React.Component<IOwnState> {

    static async getInitialProps() {
        return {
            posts: getPublishedPosts(),
        };
    }

    render() {
        const { posts } = this.props;
        return (
            // Exported at both /posts and /postsPage; /posts is the real address.
            <PageContainer title={pageTitle('Writing')} description={DESCRIPTION} canonicalPath='/posts'>
                { posts.map(({ title, slug, url, created, tags }) =>
                    (
                        <div className='mb3' key={slug}>
                            <Link href={url} as={url} style={{cursor: "pointer", textDecoration: "none"}} className={`sans-serif fw4 dark-gray link hover-gold mb1`}>
                                <span>{title}</span>
                            </Link>
                            <Created>{created}</Created>
                            <Tags>{tags.join(', ')}</Tags>
                        </div>
                    )
                ) }
            </PageContainer>
        )
    }
}

export const CreatedWarm = styled.span.attrs({
    className: `ml2 sans-serif f7 mid-gray`,
})``;

export const Created = styled.span.attrs({
    className: `ml2 sans-serif f7`,
})`
    color: #5b7cd4;
`;

export const Tags = styled.span.attrs({
    className: `ml2 sans-serif f7`,
})`
    color: #8a8a8a;
`;