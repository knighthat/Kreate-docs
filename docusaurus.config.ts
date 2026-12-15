import fs from 'node:fs';
import path from 'node:path';
import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import { APP_NAME, APP_REPO_PATH, DOC_REPO_PATH, GITHUB_URL, OWNER } from './constants';
import { addReleaseThumbnails, GENERATED_STATIC_DIR } from '#helpers/release-thumbnails.js';
import { generateReleasePosts, RELEASE_POSTS_DIR } from '#helpers/release-posts.js';

// Build-time images (release thumbnails) are served from here as well as static/.
fs.mkdirSync(GENERATED_STATIC_DIR, { recursive: true });

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

// Docusaurus doesn't read .env itself. Load it for local builds (CROWDIN_TOKEN, GITHUB_TOKEN...);
// on CI/Vercel the variables come from the environment and there is no file.
try {
  process.loadEnvFile();
} catch {}

// Inline SVG from static/vector, for the footer's HTML string (React components can't go in there).
const footerIcon = (file: string) =>
  fs.readFileSync(path.join('static/vector', file), 'utf8')
    .replace(/<svg[^>]*>/, tag =>
      tag.replace(/\s(width|height)="[^"]*"/g, '')
        .replace('<svg', '<svg width="1.1em" height="1.1em" aria-hidden="true" style="vertical-align:-0.2em;margin-right:0.25em"'))
    .trim();

const SITE_URL = `https://${APP_NAME.toLowerCase()}.${OWNER}.me`;

// Structured data so search engines know this site is about an Android app.
// No `offers` yet: during the beta, builds are on Patreon. Once it's free for everyone, add
// `offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }` (Google wants it for app rich results).
// Add each new platform to `operatingSystem` (a comma-separated list) as it ships.
const STRUCTURED_DATA = [
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: APP_NAME,
    alternateName: `${APP_NAME} Music`,
    description: 'Open-source music player and YouTube Music alternative that plays YouTube Music, Jellyfin, any OpenSubsonic-compatible server and local audio files from one library.',
    applicationCategory: 'MultimediaApplication',
    applicationSubCategory: 'Music player',
    operatingSystem: 'Android',
    url: SITE_URL,
    image: `${SITE_URL}/img/social-card.webp`,
    screenshot: `${SITE_URL}/img/screenshots/01-player.webp`,
    license: 'https://www.gnu.org/licenses/gpl-3.0.html',
    author: { '@type': 'Person', name: OWNER, url: `${GITHUB_URL}/${OWNER}` },
    sameAs: [`${GITHUB_URL}/${APP_REPO_PATH}`],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: APP_NAME,
    url: SITE_URL,
  },
];

const config: Config = {
  staticDirectories: ['static', GENERATED_STATIC_DIR],
  title: APP_NAME,
  tagline: 'Open-source music player',

  headTags: STRUCTURED_DATA.map(data => ({
    tagName: 'script',
    attributes: { type: 'application/ld+json' },
    innerHTML: JSON.stringify(data),
  })),
  favicon: 'img/favicon.ico',

  // Set the production url of your site here
  url: SITE_URL,
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/',

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: OWNER, // Usually your GitHub org/user name.
  projectName: APP_NAME, // Usually your repo name.

  onBrokenLinks: 'throw',

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl: `${GITHUB_URL}/${DOC_REPO_PATH}/tree/main`,
          path: 'docs',
          routeBasePath: '/',
        },
        blog: {
          showReadingTime: true,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl: `${GITHUB_URL}/${DOC_REPO_PATH}/tree/main`,
          // Useful options to enforce blogging best practices
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
          routeBasePath: '/blog'
        },
        theme: {
          customCss: './src/css/custom.css',
        },
        sitemap: {
          lastmod: 'date',
          // Tag and archive listings are thin, duplicate content
          ignorePatterns: ['/tags/**', '/blog/tags/**', '/blog/archive', '/blog/page/**'],
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    // Replace with your project's social card
    image: 'img/social-card.webp',
    metadata: [
      { name: 'twitter:card', content: 'summary_large_image' },
      { property: 'og:site_name', content: APP_NAME },
    ],
    navbar: {
      title: APP_NAME,
      logo: {
        alt: `${APP_NAME}\'s logo`,
        src: 'img/logo_transparent.svg',
      },
      items: [
        { type: 'docSidebar', sidebarId: 'docSidebar', label: 'Documentation', position: 'left' },
        { label: 'Blog', position: 'left', to: 'blog' },
        // Release posts have their own section (/releases); the navbar goes to GitHub.
        { label: 'Releases', position: 'left', href: `${GITHUB_URL}/${APP_REPO_PATH}/releases` },
        { label: 'Download', position: 'left', to: 'download' },
        { type: 'search', position: 'right' },
        // Top row of the mobile menu; on desktop it's left of Discord.
        { type: 'custom-repoStats', position: 'right' },
        {
          position: 'right',
          href: "https://kreate.knighthat.me/discord",
          icon: {
            icon: 'bi:discord'
          },
          label: 'Discord'
        },
        {
          position: 'right',
          href: `${GITHUB_URL}/${APP_REPO_PATH}`,
          icon: {
            icon: 'mdi:github'
          },
          label: 'GitHub'
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Pages',
          items: [
            {
              label: 'Documentation',
              to: '/docs',
            },
            {
              label: 'Blogs',
              to: '/blog',
            },
          ],
        },
        {
          title: 'Source code',
          items: [
            {
              label: 'Application',
              href: `${GITHUB_URL}/${APP_REPO_PATH}`
            },
            {
              label: 'Website',
              href: `${GITHUB_URL}/${DOC_REPO_PATH}`
            }
          ],
        },
        {
          title: 'Special thanks',
          items: [
            {
              label: 'Translators',
              to: 'translators',
            },
            {
              label: 'Credits',
              to: 'docs/credits',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} ${APP_NAME}. Built with <a href='https://docusaurus.io/' target="_blank">${footerIcon('docusaurus.svg')}<b>Docusaurus</b></a>. Powered by <a href='https://vercel.com/' target="_blank">${footerIcon('vercel-icon-dark.svg')}<b>Vercel</b></a>`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['diff', 'bash', 'markdown', 'git']
    },
    colorMode: {
      defaultMode: 'dark',
      disableSwitch: true,
      respectPrefersColorScheme: false
    },
  } satisfies Preset.ThemeConfig,

  markdown: {
    mermaid: true,
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    }
  },

  themes: [
    '@docusaurus/theme-mermaid',
    [
      // Builds the index at build time: no external service, but search only works
      // in `pnpm build`/`serve`, not in `pnpm start`.
      '@easyops-cn/docusaurus-search-local',
      {
        hashed: true,
        // Docs are served from the site root (see `routeBasePath` above).
        docsRouteBasePath: '/',
        blogDir: ['blog', path.relative(__dirname, RELEASE_POSTS_DIR)],
        blogRouteBasePath: ['/blog', '/releases'],
        language: ['en'],
        highlightSearchTermsOnTargetPage: true,
      },
    ],
  ],

  // Click an image in a doc or blog post to see it full screen.
  clientModules: ['./src/clientModules/imageLightbox.ts'],

  plugins: [
    '#plugins/custom-paths.js',
    '#plugins/dev-api-proxy.js',
    ['#plugins/offline-icons.js', { prefixes: ['mdi', 'bi', 'simple-icons'] }],
    [
      // The latest GitHub releases as posts, written at build time by release-posts.js
      // (see createConfig below). A second blog, kept out of /blog but using its layout;
      // the homepage lists them as the second row of "Recent posts".
      '@docusaurus/plugin-content-blog',
      {
        id: 'releases',
        path: RELEASE_POSTS_DIR,
        routeBasePath: '/releases',
        blogTitle: 'Releases',
        blogDescription: `Every ${APP_NAME} release and its changelog`,
        blogSidebarTitle: 'All releases',
        blogSidebarCount: 'ALL',
        authorsMapPath: path.relative(RELEASE_POSTS_DIR, path.join(__dirname, 'blog/authors.yml')),
        showReadingTime: false,
        feedOptions: { type: ['rss', 'atom'], xslt: true },
        onInlineTags: 'ignore',
        onInlineAuthors: 'warn',
        onUntruncatedBlogPosts: 'ignore',
        // Posts without `image` get one drawn from their version number.
        processBlogPosts: addReleaseThumbnails,
      },
    ],
    '#plugins/recent-posts.js',
    '#plugins/crowdin-translators.js',
    '#plugins/crowdin-stats.js',
    ['#plugins/github-stats.js', { repo: APP_REPO_PATH }],
    [
      '#plugins/discord-invite.js',
      {
        code: 'WYr9ZgJzpx',
        fallback: {
          name: 'Kreate - Music App',
          description: 'A multilingual YouTube Music frontend for Android, prioritize performance',
        },
      },
    ],
    [
      'vercel-analytics',
      {
        debug: false,
        mode: 'auto',
      },
    ],
  ],

  scripts: [
    {
      src: "https://keepandroidopen.org/banner.js",
      async: true,  
      defer: false,  
      crossorigin: 'anonymous',  
    }
  ]
};

export default async function createConfig(): Promise<Config> {
  // Must finish before the releases blog reads its folder.
  await generateReleasePosts({ repo: APP_REPO_PATH, count: 5, author: OWNER });
  return config;
}
