import * as React from 'react';

import Link from 'next/link'
import { Content, Divider, LiNonBulleted, UlNonBulleted, StyledAnchor } from 'src/components/SharedComponents';
import PageContainer from 'src/components/PageContainer';
import { getPublishedPosts } from 'src/posts';

interface LinkItem {
    href: string,
    title: string,
    description?: string,
    past?: boolean,
}

// How many of the latest posts the homepage lists.
const RECENT_POST_COUNT = 5;

const PROJECT_ITEMS: LinkItem[] = [
    { href: 'https://phillytransitlive.com', title: 'Philly Transit Live', description: 'Live locations of all your favorite SEPTA routes'  },
    { href: 'https://beartrap.email', title: 'Bear Trap', description: 'Daily email service for stock futures and insights' },
    { href: 'https://github.com/ksho/yearbook', title: 'Yearbook', description: 'Photo gallery app to host annual yearbooks' },
    { href: 'http://kshopho.com', title: 'Karl Shouler Photography' },
];

const PAST_PROJECT_ITEMS: LinkItem[] = [
    { href: 'https://whenisgoldenhour.com', title: 'whenisgoldenhour.com', description: 'Golden hour, where you\'re standing' },
    { href: 'http://perpay.com', title: 'Perpay', description: 'Building financial products, backed by your paycheck'  },
    { href: 'http://thirtymadison.com', title: 'Thirty Madison', description: 'Acquired by RemedyMeds'},
    { href: 'http://curalate.com', title: 'Curalate', description: 'Acquired by Bazaarvoice'},
    { href: 'http://monetate.com', title: 'Monetate', description: 'Acquired by Kibo Commerce'},
];

interface IOwnProps {
    recentPosts: LinkItem[],
}

export const getStaticProps = async () => ({
    props: {
        recentPosts: getPublishedPosts()
            .slice(0, RECENT_POST_COUNT)
            .map(({ title, url }) => ({ title, href: url })),
    },
});

export default class App extends React.Component<IOwnProps> {
    public renderWritingItems(items: LinkItem[]) {
        return (
            items.map((i) => {
                return (
                    <LiNonBulleted key={i.href}>
                        <Link href={i.href} as={i.href} style={{cursor: "pointer", textDecoration: "none"}} className={`dark-gray link bb hover-gold mb1`}>
                            <span>{i.title}</span>
                        </Link>
                    </LiNonBulleted>
                )
            })
        )
    }

    public renderProjectItems(projects: LinkItem[]) {
        return (
            projects.map((i) => {
                return (
                    <LiNonBulleted key={i.href}>
                        {i.past &&
                            <span>*</span>
                        }
                        <StyledAnchor href={i.href} target='_blank'>
                            {i.title}
                        </StyledAnchor>
                        { i.description &&
                            <span className='gray f7'>
                                &nbsp;&nbsp;{i.description}
                            </span>
                        }
                    </LiNonBulleted>
                )
            })
        )
    }

    render() {
        return (
            <PageContainer>
                <Content className='f4 mb2 lh-copy'>I build things. Tech, teams, businesses.. usually in venture-backed e-comm, health tech, and fintech startups. I've built through hyper-growth, 0 -{'>'} 1, acquisitions, and agents adding rocket fuel to how we operate.</Content>
                <Divider>ᐧ ᐧ ᐧ</Divider>
                <div className='f4 mb2 sans-serif'>Working on..</div>
                <Content>
                    <UlNonBulleted>
                        { this.renderProjectItems(PROJECT_ITEMS) }
                    </UlNonBulleted>
                    {/* <div><span>* </span><span className='f7'>past work</span></div> */}
                </Content>
                <Divider>ᐧ ᐧ ᐧ</Divider>
                <div className='f4 mb2 sans-serif'>Past..</div>
                <Content>
                    <UlNonBulleted>
                        { this.renderProjectItems(PAST_PROJECT_ITEMS) }
                    </UlNonBulleted>
                </Content>
                <Divider>ᐧ ᐧ ᐧ</Divider>
                <div className='f4 mb2 sans-serif'>Recent writing..</div>
                <Content>
                    <UlNonBulleted>
                        { this.renderWritingItems(this.props.recentPosts) }
                    </UlNonBulleted>
                    <Link href='/posts' as='/posts' className='hover-gold link sans-serif f6 gray i no-underline pointer'>
                        <span>..the rest of them</span>
                    </Link>
                </Content>
                <Divider>ᐧ ᐧ ᐧ</Divider>
                <Content>Find me on <StyledAnchor href='http://instagram.com/_ksho' target='_blank'>Instagram</StyledAnchor>
                    , <StyledAnchor href='http://github.com/ksho' target='_blank'>Github</StyledAnchor>
                    , and <StyledAnchor href='https://www.linkedin.com/in/karlshoulerjr/' target='_blank'>LinkedIn</StyledAnchor>.
                </Content>
            </PageContainer>
        )
    }
}
