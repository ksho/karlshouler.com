import * as React from 'react';
import { Divider, Grid } from 'src/components/SharedComponents';

import Header from 'src/components/Header';
import Head from 'src/components/Head';

interface IOwnState {
    children: React.ReactNode;
    title?: string;
    description?: string;
    noIndex?: boolean;
    canonicalPath?: string;
    article?: { published: string };
}

export default class PageContainer extends React.Component<IOwnState> {

    public render() {
        const { children, title, description, noIndex, canonicalPath, article } = this.props;

        return (
            <div className='baskerville ma2'>
                <Head title={title} description={description} noIndex={noIndex} canonicalPath={canonicalPath} article={article}/>
                <Grid>
                    <Header/>
                    <Divider>✷</Divider>
                    {children}
                </Grid>
            </div>
        )
    }
}
