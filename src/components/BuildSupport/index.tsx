import React, { type ReactNode } from 'react';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';

export type Build = 'foss' | 'github' | 'patreon';

const BUILDS: { id: Build, label: string }[] = [
  { id: 'foss', label: 'FOSS' },
  { id: 'github', label: 'GitHub' },
  { id: 'patreon', label: 'Patreon' },
];

interface Props {
  /** Builds that include this feature. */
  builds: Build[]
  /** Overrides the default title, e.g. when only part of the feature differs. */
  title?: string
  /** Optional extra detail, shown under the badges. */
  children?: ReactNode
}

/**
 * Banner placed at the top of a doc to tell readers which builds
 * include the feature described on the page.
 */
export default function BuildSupport({ builds, title, children }: Props): ReactNode {
  const all = builds.length === BUILDS.length;

  return (
    <div className={styles.banner} role='note'>
      <div className={styles.row}>
        <strong className={styles.title}>
          {title ?? (all ? 'Available in every build' : 'Build availability')}
        </strong>
        <ul className={styles.list}>
          {BUILDS.map(({ id, label }) => {
            const has = builds.includes(id);
            return (
              <li key={id} className={`${styles.badge} ${has ? styles.yes : styles.no}`}>
                <span aria-hidden>{has ? '✓' : '✗'}</span>
                {label}
                <span className={styles.sr}>{has ? ' (included)' : ' (not included)'}</span>
              </li>
            );
          })}
        </ul>
      </div>
      {children && <div className={styles.note}>{children}</div>}
      {(!all || title) && (
        <div className={styles.note}>
          Not sure which you have? See <Link to='/docs/choosing-your-build'>Choosing your build</Link>.
        </div>
      )}
    </div>
  );
}
