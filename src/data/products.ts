import {
  AETHON_URL,
  CINTURON_URL,
  CURSEDELETE_CHANGELOG_URL,
  CURSEDELETE_GITHUB_URL,
  CURSEDELETE_ICON,
  CURSEDELETE_VERSION,
  FRK_CHANGELOG_URL,
  FRK_GITHUB_URL,
  FRK_ICON,
  FRK_VERSION,
  HEALTH_JOURNAL_ICON,
  HEALTH_JOURNAL_PLAY_URL,
  HEALTH_JOURNAL_VERSION,
  MY_LITTLE_CRM_APP_STORE_URL,
  MY_LITTLE_CRM_APP_STORE_VERSION,
  MY_LITTLE_CRM_CHANGELOG_URL,
  MY_LITTLE_CRM_DEMO_URL,
  MY_LITTLE_CRM_GITHUB_URL,
  MY_LITTLE_CRM_ICON,
  MY_LITTLE_CRM_PLAY_URL,
  MY_LITTLE_CRM_VERSION,
  ORBIT_GUARD_APP_STORE_URL,
  ORBIT_GUARD_CHANGELOG_URL,
  ORBIT_GUARD_ICON,
  ORBIT_GUARD_PLAY_URL,
  ORBIT_GUARD_VERSION,
  TELECUE_APP_STORE_URL,
  TELECUE_CHANGELOG_URL,
  TELECUE_GITHUB_URL,
  TELECUE_ICON,
  TELECUE_VERSION,
} from '../consts';

export type ProductStatus = 'active' | 'preview';
export type ProductDestination = 'internal' | 'external';

export interface Product {
  /** URL slug used for internal product routes. */
  slug: string;
  /** User-facing product name. */
  name: string;
  /** Short one-line description used on cards. */
  tagline: string;
  /** Longer description used on the Products page. */
  description: string;
  status: ProductStatus;
  statusLabel: string;
  /** Whether the primary product experience lives on repasscloud.com or an external site. */
  destination: ProductDestination;
  /** Where the "learn more" / primary action for this product should go. */
  href: string;
  /** Set when destination is 'external'. */
  externalUrl?: string;
  githubUrl?: string;
  /** Optional live demo that runs in the browser. */
  demoUrl?: string;
  /** Google Play store listing; shown as the official Google Play badge. */
  googlePlayUrl?: string;
  /** App Store listing; shown as the official App Store badge. */
  appStoreUrl?: string;
  /** Two-letter monogram shown in a tile when iconImage isn't set. */
  monogram: string;
  /** Tile colour for the monogram. */
  colour: string;
  /** Short product type, e.g. "Command-line tool". */
  kind: string;
  /** Real product artwork (site-relative path); takes priority over `monogram` when set. */
  iconImage?: string;
  /** Current published version, e.g. "v2.0.0". Update when publishing a new release. */
  version?: string;
  /** Raw markdown URL for a Keep a Changelog-style CHANGELOG.md, rendered on `releaseNotesHref`. */
  changelogUrl?: string;
  /** Internal release notes route, rendered from `changelogUrl`. */
  releaseNotesHref?: string;
  tags: string[];
  showOnHomepage: boolean;
}

export const products: Product[] = [
  {
    slug: 'telecue',
    name: 'TeleCue',
    tagline: 'A free teleprompter for Mac, iPhone and iPad that scrolls your script at your speaking pace.',
    description:
      'TeleCue turns a text or Markdown script into a smooth prompt for videos, podcasts, presentations and calls. On a Mac the prompter floats above your other apps; on iPhone and iPad it fills the screen. It is open source, with no account, ads or tracking, and your scripts stay on your device.' +
      (TELECUE_APP_STORE_URL ? '' : ' The Mac app is available now; iPhone and iPad are coming soon to the App Store.'),
    status: 'active',
    statusLabel: 'Active product · open source',
    destination: 'internal',
    href: '/products/telecue/',
    githubUrl: TELECUE_GITHUB_URL,
    ...(TELECUE_APP_STORE_URL ? { appStoreUrl: TELECUE_APP_STORE_URL } : {}),
    monogram: 'TC',
    colour: '#0b1220',
    kind: 'Teleprompter app',
    iconImage: TELECUE_ICON,
    version: TELECUE_VERSION,
    changelogUrl: TELECUE_CHANGELOG_URL,
    releaseNotesHref: '/products/telecue/release-notes/',
    tags: ['Swift', 'SwiftUI', 'macOS', 'iOS', 'iPadOS', 'Offline'],
    showOnHomepage: true,
  },
  {
    slug: 'frk',
    name: 'frk',
    tagline: 'One release process for every Flutter app: checked, signed and verified builds, run from your own machine.',
    description:
      'frk (Flutter Release Kit) is a free, open-source command-line tool that builds, deploys and releases Flutter apps the same way in every app. It checks the version, opens the signing key, runs your tests, verifies every Android build and writes a release record, then publishes to Google Play when you ask it to. Signed releases for iOS, macOS and Windows, and App Store uploads, are in progress.',
    status: 'active',
    statusLabel: 'Active product · open source',
    destination: 'internal',
    href: '/products/frk/',
    githubUrl: FRK_GITHUB_URL,
    monogram: 'FR',
    colour: '#090c30',
    kind: 'Command-line tool',
    iconImage: FRK_ICON,
    version: FRK_VERSION,
    changelogUrl: FRK_CHANGELOG_URL,
    releaseNotesHref: '/products/frk/release-notes/',
    tags: ['Dart', 'Flutter', 'CLI', 'macOS', 'Windows', 'Linux'],
    showOnHomepage: true,
  },
  {
    slug: 'my-little-crm',
    name: 'My Little CRM',
    tagline: 'A private, offline record of your own conversations: who you spoke with, what was said, and what they promised.',
    description:
      'My Little CRM is a personal ledger for home users. Log calls, emails and letters with companies and people, track follow-ups, and search or export the history. It needs no account and no network connection, and your records stay on your device.',
    status: 'active',
    statusLabel: 'Active product',
    destination: 'internal',
    href: '/products/my-little-crm/',
    githubUrl: MY_LITTLE_CRM_GITHUB_URL,
    demoUrl: MY_LITTLE_CRM_DEMO_URL,
    appStoreUrl: MY_LITTLE_CRM_APP_STORE_URL,
    googlePlayUrl: MY_LITTLE_CRM_PLAY_URL,
    monogram: 'ML',
    colour: '#18141f',
    kind: 'Personal app',
    iconImage: MY_LITTLE_CRM_ICON,
    version: MY_LITTLE_CRM_APP_STORE_VERSION,
    changelogUrl: MY_LITTLE_CRM_CHANGELOG_URL,
    releaseNotesHref: '/products/my-little-crm/release-notes/',
    tags: ['Flutter', 'iOS', 'iPadOS', 'Android', 'macOS', 'Windows', 'Offline'],
    showOnHomepage: false,
  },
  {
    slug: 'health-journal',
    name: 'Health Journal',
    tagline: 'A private, offline journal of your medications, symptoms and measurements.',
    description:
      'Health Journal keeps a personal record of what you took or skipped, where it hurt and what you measured, in an encrypted journal on your phone. It is free, has no account, ads or cloud sync, and exports a PDF or CSV when you want to share it.',
    status: HEALTH_JOURNAL_PLAY_URL ? 'active' : 'preview',
    statusLabel: HEALTH_JOURNAL_PLAY_URL ? 'Active product' : 'Coming soon · Android',
    destination: 'internal',
    href: '/products/health-journal/',
    ...(HEALTH_JOURNAL_PLAY_URL ? { googlePlayUrl: HEALTH_JOURNAL_PLAY_URL } : {}),
    monogram: 'HJ',
    colour: '#18141f',
    kind: 'Personal app',
    iconImage: HEALTH_JOURNAL_ICON,
    version: HEALTH_JOURNAL_VERSION,
    tags: ['Flutter', 'Android', 'iOS (planned)', 'Offline', 'Encrypted'],
    showOnHomepage: false,
  },
  {
    slug: 'orbit-guard',
    name: 'Orbit Guard',
    tagline: 'A one-tap arcade game: guard your planet from an orbiting satellite.',
    description:
      'Orbit Guard is a free arcade game for phones and tablets. Your satellites orbit the planet and fire on their own; tap to reverse direction and meet each threat. Survive the waves, beat the mothership, and spend coins on upgrades. No account, ads or tracking.',
    status: ORBIT_GUARD_PLAY_URL || ORBIT_GUARD_APP_STORE_URL ? 'active' : 'preview',
    statusLabel: ORBIT_GUARD_PLAY_URL || ORBIT_GUARD_APP_STORE_URL ? 'Active product' : 'Coming soon · Android & iOS',
    destination: 'internal',
    href: '/products/orbit-guard/',
    ...(ORBIT_GUARD_PLAY_URL ? { googlePlayUrl: ORBIT_GUARD_PLAY_URL } : {}),
    ...(ORBIT_GUARD_APP_STORE_URL ? { appStoreUrl: ORBIT_GUARD_APP_STORE_URL } : {}),
    monogram: 'OG',
    colour: '#0e1430',
    kind: 'Game',
    iconImage: ORBIT_GUARD_ICON,
    version: ORBIT_GUARD_VERSION,
    changelogUrl: ORBIT_GUARD_CHANGELOG_URL,
    tags: ['Flutter', 'Android', 'iOS', 'Offline', 'Game'],
    showOnHomepage: false,
  },
  {
    slug: 'cursedelete',
    name: 'CurseDelete 2',
    tagline: 'A native, high-performance deletion engine for files and directory trees that refuse to die.',
    description:
      'CurseDelete 2 is a from-scratch Rust rewrite of RePass Cloud’s deletion utility. It streams deletion while it enumerates, tunes its own concurrency to the storage target it is running against, and structurally refuses to ever delete a filesystem or SMB share root.',
    status: 'active',
    statusLabel: 'Active product · pre-release',
    destination: 'internal',
    href: '/products/cursedelete/',
    githubUrl: CURSEDELETE_GITHUB_URL,
    monogram: 'CD',
    colour: '#18141f',
    kind: 'Command-line tool',
    iconImage: CURSEDELETE_ICON,
    version: CURSEDELETE_VERSION,
    changelogUrl: CURSEDELETE_CHANGELOG_URL,
    releaseNotesHref: '/products/cursedelete/release-notes/',
    tags: ['Rust', 'CLI', 'macOS', 'Windows', 'Linux'],
    showOnHomepage: true,
  },
  {
    slug: 'cinturon360',
    name: 'Cinturon360',
    tagline: 'Multi-tenant operational control software for identity-sensitive, partner-heavy enterprise workflows.',
    description:
      'Cinturon360 is RePass Cloud’s flagship platform: multi-tenant architecture, delegated administration, identity-aware controls, and full auditability for organisations that need evidence, not just automation.',
    status: 'active',
    statusLabel: 'Active product',
    destination: 'external',
    href: CINTURON_URL,
    externalUrl: CINTURON_URL,
    monogram: 'C3',
    colour: '#6a1fc4',
    kind: 'Enterprise platform',
    tags: ['.NET', 'Azure', 'Entra ID', 'Multi-tenant'],
    showOnHomepage: true,
  },
  {
    slug: 'aethon-jobs',
    name: 'Aethon Jobs',
    tagline: 'Hiring intelligence and verification platform focused on trust and marketplace integrity.',
    description:
      'Aethon Jobs is RePass Cloud’s hiring intelligence platform, built around verified actors, workflow integrity, and recruiter-grade operational flow for hiring marketplaces.',
    status: 'active',
    statusLabel: 'Active product',
    destination: 'external',
    href: AETHON_URL,
    externalUrl: AETHON_URL,
    monogram: 'AJ',
    colour: '#c2186f',
    kind: 'Hiring platform',
    tags: ['.NET', 'Blazor', 'PostgreSQL', 'AI'],
    showOnHomepage: true,
  },
];

export interface ArchiveProject {
  name: string;
  description: string;
  githubUrl?: string;
  note?: string;
}

export const archiveProjects: ArchiveProject[] = [
  {
    name: 'CurseDelete (legacy)',
    description:
      'The original CurseDelete implementations (a cross-platform C# CLI, and an early Rust prototype). Superseded by CurseDelete 2, RePass Cloud’s current active product.',
    note: 'Superseded — see the current product at /products/cursedelete/.',
  },
  {
    name: 'LunaVPN',
    description: 'WireGuard privacy service retained as historical open-source work.',
    githubUrl: 'https://github.com/repasscloud/lunavpn',
  },
  {
    name: 'OptechX',
    description: 'Windows SOE tooling concepts from earlier product work.',
    githubUrl: 'https://github.com/repasscloud/optechx',
  },
  {
    name: 'WanderConnect',
    description: 'Experience platform concept retained as archived reference.',
    githubUrl: 'https://github.com/repasscloud/wanderconnect',
  },
  {
    name: 'TigerGrab',
    description: 'Utility tooling retained for portfolio continuity.',
    githubUrl: 'https://github.com/repasscloud/tigergrab',
  },
  {
    name: 'CveInfo',
    description: 'CLI utility for vulnerability workflow support.',
    githubUrl: 'https://github.com/repasscloud/cveinfo',
  },
];
