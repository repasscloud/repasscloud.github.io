export const SITE_TITLE = 'RePass Cloud';
// Homepage <title>. Kept at 50-60 characters for search results.
export const HOME_TITLE = 'RePass Cloud | Australian Software Products and AI Books';
export const SITE_DESCRIPTION =
  'RePass Cloud is an Australian software company and publisher. We build and run CurseDelete 2, Cinturon360 and Aethon Jobs, and publish How-To-Use-AI.com.';
export const SITE_DOMAIN = 'https://repasscloud.com';
export const DEFAULT_OG_IMAGE = '/img/og-default.png';
export const PUBLISHING_OG_IMAGE = '/img/og-publishing.png';
export const ENGINEERING_OG_IMAGE = '/img/og-engineering.png';
export const BRAND_MARK = '/brand/repasscloud-mark.svg';
export const BRAND_LOGO_PNG = '/brand/png/repasscloud-mark-512.png';
export const GTM_CONTAINER_ID = 'GTM-N5D945ZS';
export const GA_MEASUREMENT_ID = 'G-RLMZK1PDGS';

export const CINTURON_URL = 'https://cinturon360.com';
export const GITHUB_URL = 'https://github.com/repasscloud';
export const AETHON_URL = 'https://aethonjobs.com';

export const TWITTER_URL = 'https://twitter.com/repasscloud';
export const LINKEDIN_URL = 'https://www.linkedin.com/company/repass-cloud';
// Public Stripe Climate commitment page (1% of revenue to carbon removal).
export const STRIPE_CLIMATE_URL = 'https://climate.stripe.com/B5BiSH';

export const CONTACT_EMAIL = 'hello@repasscloud.com';
// Cloudflare Turnstile site key for the contact form (public; the secret is the
// TURNSTILE_SECRET Worker secret). Empty string = widget not shown.
export const TURNSTILE_SITEKEY = '0x4AAAAAAGBXODcQQJ84KKDy';
export const COMPANY_LEGAL_NAME = 'RePass Cloud Pty Ltd';
export const COMPANY_ABN = '74 642 243 801';
export const COMPANY_ACN = '642 243 801';
// Registered in New South Wales; business address in South Australia
// (source: repasscloud-legal-pack-2026-09-24, corporate details).
export const COMPANY_ADDRESS = 'Findon, SA 5023, Australia';
export const COMPANY_ADDRESS_PARTS = {
  addressLocality: 'Findon',
  addressRegion: 'SA',
  postalCode: '5023',
  addressCountry: 'AU',
};

export const CURSEDELETE_GITHUB_URL = 'https://github.com/repasscloud/cursedelete-2';
export const CURSEDELETE_LICENSING_URL = 'https://github.com/repasscloud/cursedelete-2/blob/main/docs/LICENSING.md';
export const CURSEDELETE_OG_IMAGE = '/img/og-cursedelete.png';
export const CURSEDELETE_ICON = '/img/cursedelete-icon.png';
export const CURSEDELETE_CHANGELOG_URL =
  'https://raw.githubusercontent.com/repasscloud/cursedelete-2/refs/heads/main/CHANGELOG.md';

// Update this when a new CurseDelete 2 version is published — it's the
// single place the product page's displayed version comes from.
export const CURSEDELETE_VERSION = 'v2.0.0';

// frk (Flutter Release Kit): free, MIT-licensed release CLI for Flutter apps,
// published on pub.dev as flutter_release_kit. Logos in public/img/frk/ come
// from the repo's assets/branding/; og-frk.png and frk-icon.png are rendered
// by script/generate-og-images.mjs.
export const FRK_GITHUB_URL = 'https://github.com/repasscloud/flutter-release-kit';
export const FRK_PUBDEV_URL = 'https://pub.dev/packages/flutter_release_kit';
export const FRK_DOCS_URL = `${FRK_GITHUB_URL}/blob/main/doc/RELEASING.md`;
export const FRK_PUBLISHING_URL = `${FRK_GITHUB_URL}/blob/main/doc/publishing.md`;
export const FRK_RELEASES_URL = `${FRK_GITHUB_URL}/releases`;
export const FRK_CHANGELOG_URL =
  'https://raw.githubusercontent.com/repasscloud/flutter-release-kit/refs/heads/main/CHANGELOG.md';
export const FRK_ICON = '/img/frk-icon.png';
export const FRK_OG_IMAGE = '/img/og-frk.png';
// Update by hand once a version is on pub.dev, GitHub Releases and the Homebrew tap.
export const FRK_VERSION = 'v0.3.0';

// TeleCue: free, MIT-licensed teleprompter for Mac, iPhone and iPad. The icon
// (public/img/telecue/telecue-icon.svg) comes from the repo's res/ folder;
// og-telecue.png and telecue-icon.png are rendered by script/generate-og-images.mjs.
export const TELECUE_GITHUB_URL = 'https://github.com/repasscloud/telecue';
export const TELECUE_RELEASES_URL = `${TELECUE_GITHUB_URL}/releases`;
export const TELECUE_CHANGELOG_URL =
  'https://raw.githubusercontent.com/repasscloud/telecue/refs/heads/main/CHANGELOG.md';
export const TELECUE_ICON = '/img/telecue-icon.png';
export const TELECUE_OG_IMAGE = '/img/og-telecue.png';
// Update by hand on release. The Mac download links are built from it, so the
// GitHub release must be published first.
export const TELECUE_VERSION = 'v0.3.0';
// App Store listing, one for Mac, iPhone and iPad. Empty until it's live:
// setting it shows the badge and replaces "Coming soon" on the product page.
export const TELECUE_APP_STORE_URL: string = '';

export const MY_LITTLE_CRM_GITHUB_URL = 'https://github.com/repasscloud/my-little-crm';
export const MY_LITTLE_CRM_RELEASES_URL = `${MY_LITTLE_CRM_GITHUB_URL}/releases`;
export const MY_LITTLE_CRM_LICENSE_URL = `${MY_LITTLE_CRM_GITHUB_URL}/blob/main/LICENSE`;
export const MY_LITTLE_CRM_CHANGELOG_URL =
  'https://raw.githubusercontent.com/repasscloud/my-little-crm/refs/heads/main/CHANGELOG.md';
// Browser demo (Flutter web build on its own Worker). Always runs the latest
// published version, with sample data; nothing is stored.
export const MY_LITTLE_CRM_DEMO_URL = 'https://my-little-crm-demo.repasscloud.com';
// One-minute tour. Linked, not embedded: YouTube's player would load third-party
// scripts before consent.
export const MY_LITTLE_CRM_VIDEO_URL = 'https://youtu.be/Znv-JK1Cubs';
// Google Play store listing (Android).
export const MY_LITTLE_CRM_PLAY_URL = 'https://play.google.com/store/apps/details?id=com.repasscloud.mylittlecrm';
// App Store listing: one for iPhone, iPad and Mac (universal purchase). No country
// in the URL, so Apple opens the visitor's own store.
export const MY_LITTLE_CRM_APP_STORE_URL = 'https://apps.apple.com/app/my-little-crm/id6848443858';
export const MY_LITTLE_CRM_ICON = '/img/my-little-crm-icon.png';
export const MY_LITTLE_CRM_OG_IMAGE = '/img/og-my-little-crm.png';

// Update by hand on release, with the matching download file names on
// /products/my-little-crm/ (they follow my-little-crm-<version>-<platform>).
// This is the latest GitHub release; the App Store can be ahead of it.
export const MY_LITTLE_CRM_VERSION = 'v1.2.0';
export const MY_LITTLE_CRM_APP_STORE_VERSION = 'v1.2.0';

// Health Journal: free, offline medication and symptom journal (Android first,
// iOS later). Source repo is public but proprietary-licensed, so the site does
// not link it.
export const HEALTH_JOURNAL_ICON = '/img/health-journal-icon.png';
// Update by hand on release.
export const HEALTH_JOURNAL_VERSION = 'v1.0.0';
// Google Play listing. Empty until the listing is live; the Play badge only
// renders when this is set. Then also set the product status to 'active'.
export const HEALTH_JOURNAL_PLAY_URL = '';

// Orbit Guard: free one-tap arcade game (Android and iOS). Games share
// /legal/games-privacy/ and /legal/games-terms/.
export const ORBIT_GUARD_ICON = '/img/orbit-guard-icon.png';
// Update by hand on release.
export const ORBIT_GUARD_VERSION = 'v1.0.0';
// The product page shows only the ORBIT_GUARD_VERSION section of this file.
export const ORBIT_GUARD_CHANGELOG_URL =
  'https://raw.githubusercontent.com/repasscloud/mobile-games/refs/heads/main/orbit_guard/CHANGELOG.md';
// Store listings. Each badge renders only when its URL is set.
export const ORBIT_GUARD_PLAY_URL = 'https://play.google.com/store/apps/details?id=com.repasscloud.orbitguard';
export const ORBIT_GUARD_APP_STORE_URL = 'https://apps.apple.com/us/app/orbit-guard/id6847127948';

// Stripe-hosted purchase pages, one per edition (Community/Education are
// free but still issue a licence through Stripe Checkout). These are
// currently Stripe *test-mode* links (buy.stripe.com/test_...) — swap for
// live-mode links before this goes to production.
export const CURSEDELETE_STRIPE_LINKS: Record<'community' | 'education' | 'business' | 'enterprise', string> = {
  community: 'https://buy.stripe.com/test_dRm3cogwS8zYd7seNuffy04',
  education: 'https://buy.stripe.com/test_fZu28kfsOdUiebwdJqffy05',
  business: 'https://buy.stripe.com/test_dRm9AM0xU8zYd7s20Iffy07',
  enterprise: 'https://buy.stripe.com/test_cNieV6bcy7vUd7s34Mffy08',
};
