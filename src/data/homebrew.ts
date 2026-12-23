import {
  CURSEDELETE_ICON,
  CURSEDELETE_VERSION,
  FRK_ICON,
  FRK_VERSION,
  MY_LITTLE_CRM_ICON,
  MY_LITTLE_CRM_VERSION,
  TELECUE_ICON,
  TELECUE_VERSION,
} from '../consts';

/**
 * Packages in the RePass Cloud Homebrew tap, shown on /products/homebrew/.
 * Source of truth: Formula/ and Casks/ on `main` of repasscloud/homebrew-tap.
 * Add an entry when a package is added there. Versions come from consts.ts
 * where the product has one; update bigdl's here by hand.
 */
export const HOMEBREW_TAP = 'repasscloud/tap';
export const HOMEBREW_TAP_URL = 'https://github.com/repasscloud/homebrew-tap';

export interface BrewPackage {
  /** Name in the tap. */
  name: string;
  title: string;
  kind: 'formula' | 'cask';
  desc: string;
  version: string;
  requires: string;
  licence: string;
  href: string;
  external?: boolean;
  icon?: string;
}

export const brewPackages: BrewPackage[] = [
  {
    name: 'telecue',
    title: 'TeleCue',
    kind: 'cask',
    desc: 'A teleprompter that floats above your other apps and scrolls your script at your speaking pace.',
    version: TELECUE_VERSION,
    requires: 'macOS 14 or later, on Apple silicon or Intel',
    licence: 'MIT',
    href: '/products/telecue/',
    icon: TELECUE_ICON,
  },
  {
    name: 'my-little-crm',
    title: 'My Little CRM',
    kind: 'cask',
    desc: 'A private, offline record of your calls, emails and letters: who you spoke with, what was said and what they promised.',
    version: MY_LITTLE_CRM_VERSION,
    requires: 'macOS 12 or later, on Apple silicon',
    licence: 'MIT',
    href: '/products/my-little-crm/',
    icon: MY_LITTLE_CRM_ICON,
  },
  {
    name: 'frk',
    title: 'frk',
    kind: 'formula',
    desc: 'Flutter Release Kit: builds, signs, verifies and releases Flutter apps the same way in every app.',
    version: FRK_VERSION,
    requires: 'macOS 14 or later, on Apple silicon, with Flutter',
    licence: 'MIT',
    href: '/products/frk/',
    icon: FRK_ICON,
  },
  {
    name: 'cursdel',
    title: 'CurseDelete 2',
    kind: 'formula',
    desc: 'Deletes large or stubborn directory trees quickly, with a dry run first and protection for filesystem roots.',
    version: CURSEDELETE_VERSION,
    requires: 'Apple silicon or Intel',
    licence: 'Apache 2.0',
    href: '/products/cursedelete/',
    icon: CURSEDELETE_ICON,
  },
  {
    name: 'bigdl',
    title: 'bigdl',
    kind: 'formula',
    desc: 'Downloads large files from the command line. Interrupted downloads resume, and big files can come down in several parts at once.',
    version: 'v0.2.0',
    requires: 'macOS 15 or later, on Apple silicon or Intel',
    licence: 'GPL 3.0',
    href: 'https://github.com/repasscloud/bigdl',
    external: true,
  },
];

export const brewInstall = (p: BrewPackage) =>
  `brew install ${p.kind === 'cask' ? '--cask ' : ''}${HOMEBREW_TAP}/${p.name}`;
