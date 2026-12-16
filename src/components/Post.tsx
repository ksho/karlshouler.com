import React from 'react'
import styled from 'styled-components';

import PageContainer from 'src/components/PageContainer';
import { Content } from './SharedComponents';
import { pageTitle } from 'src/site';

interface IOwnState {
    title: string;
    created: string;
    description?: string;
    draft?: boolean;
    children: React.ReactNode;
}

export default class Post extends React.Component<IOwnState> {
    render() {
        const { title, created, description, draft, children } = this.props;
        return (
            <PageContainer
                title={pageTitle(title)}
                // Photo-only posts have no prose to excerpt; fall back to the site description.
                description={description || undefined}
                // Drafts are exported but unlisted, so keep them out of search too.
                noIndex={draft}
                article={{ published: created }}
            >
                <PostMeta>
                    <h2 className='sans-serif lh-title fw3 ma0'>{title}</h2>
                    <CreatedTime>{created}</CreatedTime>
                </PostMeta>
                <Content>
                    {children}
                </Content>
            </PageContainer>
        );
    }
}

const PostMeta = styled.div``;

const CreatedTime = styled.div.attrs({
    className: `sans-serif f7`,
})`
    color: #797979;
    font-weight: 500;
    margin-top: 8px;
`;
