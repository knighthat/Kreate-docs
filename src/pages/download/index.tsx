import type { ReactNode } from 'react';
import clsx from 'clsx';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';

import { BuildBadges, type Build } from '@site/src/components/DownloadBadges';
import { APP_NAME } from '@site/constants';
import styles from './styles.module.css';


const CHOOSING_BUILD = '/docs/choosing-your-build';

type Section = {
  build: Build
  title: string
  description: string
}

const SECTIONS: Section[] = [
  {
    build: 'patreon',
    title: 'Patreon build',
    description: 'Advanced features for paid supporters. It is released under the same license as the other builds.',
  },
];

const NEXT_STEPS: { to: string, label: string }[] = [
  { to: '/docs/faq/multiple-apks', label: 'Which APK do I need?' },
  { to: '/docs/installing-the-apk', label: 'Installing the APK' },
  { to: '/verify', label: 'Verify your download' },
];


export default function Download(): ReactNode {
  return (
    <Layout
      title='Download'
      description={`Download ${APP_NAME}, the open-source music player and YouTube Music alternative for Android.`}
    >
      <main className={clsx('container', styles.page)}>
        <h1>Download {APP_NAME}</h1>
        <p className={styles.lead}>
          {APP_NAME} is available on Patreon. Read <Link to={CHOOSING_BUILD}>Choosing your build</Link> for details.
        </p>

        {SECTIONS.map( ({ build, title, description }) => (
          <section key={build} className={styles.section}>
            <h2>{title}</h2>
            <p className={styles.description}>
              {description}{' '}
              <Link to={`${CHOOSING_BUILD}#${build}-build`}>
                Learn more
              </Link>
            </p>
            <BuildBadges build={build} className={styles.badges} />
          </section>
        ))}

        <nav className={styles.nextSteps} aria-label='Next steps'>
          {NEXT_STEPS.map( ({ to, label }) => (
            <Link key={to} to={to} className={clsx('button button--secondary button--outline', styles.nextStep)}>
              {label}
            </Link>
          ))}
        </nav>
      </main>
    </Layout>
  );
}
