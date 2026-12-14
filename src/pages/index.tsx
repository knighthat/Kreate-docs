import type {ReactNode} from 'react';
import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';

import Banner from '@components/homepage/Banner';
import Features from '@components/homepage/Features';
import RecentPosts from '@components/homepage/RecentPosts';
import Screenshots from '@components/homepage/Screenshots';
import Community from '@components/homepage/Community';
import Donation from '@components/homepage/Donation';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { APP_NAME } from '@site/constants';


export default function Home(): ReactNode {
  // Set via <Head> because Layout's `title` always appends " | <site title>".
  // Lead with the phrases people search for: "YouTube Music alternative", "Android music player".
  // Android is the only platform for now; drop it from the title once there are others.
  const TITLE = `${APP_NAME}: Open-Source Music Player & YouTube Music Alternative for Android`;
  const DESCRIPTION = `${APP_NAME} is an open-source music player, on Android today. Stream YouTube Music, Jellyfin, any OpenSubsonic-compatible server and your local files from one library, with offline downloads and synced lyrics.`;

  return (
    <Layout description={DESCRIPTION}>
      <Head>
        <title>{TITLE}</title>
        <meta property="og:title" content={TITLE} />
      </Head>

      <Banner />

      <main>
        <Screenshots />
        <Features />
        <RecentPosts />
        <Community />
        <Donation />
      </main>

      <SpeedInsights />
    </Layout>
  );
}
