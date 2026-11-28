// Site identity. Each value can be overridden with a VITE_* environment
// variable (e.g. in Vercel project settings); the defaults keep the site
// correctly branded when none are set.
const env = import.meta.env;

/** Short brand name shown in the header and browser tab. */
export const SITE_NAME: string = env.VITE_SITE_NAME || 'BetterCamaligan';

/** Name of the local government unit this portal covers. */
export const GOVERNMENT_NAME: string = env.VITE_GOVERNMENT_NAME || 'Camaligan';
