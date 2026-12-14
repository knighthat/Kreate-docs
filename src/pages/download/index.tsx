import type { ReactNode } from 'react';
import clsx from 'clsx';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';

import { BuildBadges, type Build } from '@site/src/components/DownloadBadges';
import { APP_NAME } from '@site/constants';
import styles from './styles.module.css';


const CHOOSING_BUILD = '/docs/choosing-your-build';
const MULTIPLE_APKS = '/docs/faq/multiple-apks';
const INSTALLING = '/docs/installing-the-apk';
const VERIFY = '/verify';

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

/** The end of each APK's file name, and what it's for. Same list as the multiple-APKs FAQ. */
const APKS: { suffix: string, forWhat: string }[] = [
  { suffix: '-universal.apk', forWhat: 'Every device. Pick this one if you aren\'t sure.' },
  { suffix: '-arm64.apk', forWhat: '64-bit ARM: almost every phone from the last several years' },
  { suffix: '-armv7.apk', forWhat: '32-bit ARM: some older or low-end phones' },
  { suffix: '-x86_64.apk', forWhat: '64-bit Intel/AMD: Chromebooks and emulators' },
  { suffix: '-x86.apk', forWhat: '32-bit Intel/AMD: a few older tablets and emulators' },
];

const NEXT_STEPS: { to: string, label: string }[] = [
  { to: MULTIPLE_APKS, label: 'Which APK do I need?' },
  { to: INSTALLING, label: 'Installing the APK' },
  { to: VERIFY, label: 'Verify your download' },
];


export default function Download(): ReactNode {
  return (
    <Layout
      title='Download'
      description={`Download ${APP_NAME}, the open-source music player and YouTube Music alternative for Android: which APK to pick, how to install it and how to check it's genuine.`}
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

        <section className={styles.section}>
          <h2>Requirements</h2>
          <ul>
            <li><b>Android 7.0</b> or newer.</li>
            <li>Phones, tablets and foldables. <Link to='/docs/features/integrations/android-auto'>Android Auto</Link> works too.</li>
            <li>More platforms are planned.</li>
          </ul>
        </section>

        <section className={styles.section}>
          <h2>Which APK do I need?</h2>
          <p>
            Each release has several APKs. They're the same app, built for different processors, and the end of
            the file name tells them apart. A processor-specific APK is smaller, but won't install on a device
            with a different processor.
          </p>
          <div className={styles.tableWrap}>
            <table>
              <thead>
                <tr><th>File name ends in</th><th>For</th></tr>
              </thead>
              <tbody>
                {APKS.map( ({ suffix, forWhat }) => (
                  <tr key={suffix}><td><code>{suffix}</code></td><td>{forWhat}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            To check your processor, drop an APK onto the <Link to={VERIFY}>verify page</Link>, which lists the
            processors it supports, or use a hardware info app. More in{' '}
            <Link to={MULTIPLE_APKS}>Why are there multiple APKs?</Link>
          </p>
        </section>

        <section className={styles.section}>
          <h2>Installing</h2>
          <ol>
            <li>Open the downloaded APK from your browser's downloads or a file manager.</li>
            <li>
              The first time, Android blocks apps from that source: tap <b>Settings</b>, turn on <b>Allow from this
              source</b> and go back.
            </li>
            <li>Tap <b>Install</b>. If Google Play Protect offers to scan {APP_NAME}, you can skip it or allow it.</li>
            <li>Tap <b>Open</b>. The <Link to='/docs/getting-started/first-launch'>setup wizard</Link> walks you through the rest.</li>
          </ol>
          <p>
            Step by step, with screenshots: <Link to={INSTALLING}>Installing the APK</Link>. Coming from {APP_NAME} v2?
            See <Link to='/docs/migrate-from-v2'>Migrate from v2</Link>.
          </p>
        </section>

        <section className={styles.section}>
          <h2>Is it safe?</h2>
          <p>
            {APP_NAME} is open source under the GPL 3.0 or later, so anyone can read the code. To make sure your
            APK is genuine and unmodified, drop it onto the <Link to={VERIFY}>verify page</Link>: the file is
            checked in your browser and never uploaded.
            See <Link to='/docs/how-to-verify-signatures'>How to verify signatures</Link> for the details.
          </p>
        </section>

        <section className={styles.section}>
          <h2>Updates</h2>
          <p>
            The Patreon build updates itself through its built-in updater once you sign in with Patreon. You choose
            whether it installs updates automatically, tells you about them or waits for you to check, and which
            channel you follow: stable, beta or alpha. See <Link to='/docs/updating'>Updating {APP_NAME}</Link>.
          </p>
        </section>

        <section className={styles.section}>
          <h2>Why Patreon?</h2>
          <p>
            {APP_NAME} is in beta, and beta builds go to supporters on Patreon. Once the beta is over, {APP_NAME} is
            free for everyone. Only features that rely on paid services stay with paid supporters; their code is
            open source like the rest. See{' '}
            <Link to='/docs/faq/features-missing-in-build'>Why is a feature missing in my build?</Link>
          </p>
        </section>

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
