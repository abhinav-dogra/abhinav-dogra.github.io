// The one place that says where the site lives.
//
// User site     https://USERNAME.github.io/       SITE_URL = 'https://USERNAME.github.io'  BASE = '/'
// Project site  https://USERNAME.github.io/REPO/  SITE_URL = 'https://USERNAME.github.io'  BASE = '/REPO/'
// Own domain    https://example.com/              SITE_URL = 'https://example.com'         BASE = '/'
//
// The GitHub Actions workflow sets SITE_URL and BASE_PATH itself, so edit these
// defaults only for local builds or a custom domain.
export const SITE_URL = process.env.SITE_URL ?? 'https://anshuldogra001.github.io';
export const BASE = process.env.BASE_PATH ?? '/';
