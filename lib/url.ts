// The live address. On Vercel this is the production domain: the vercel.app address now,
// and signlabadvertising.ae automatically once that domain is connected to the project.
const prod = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const SITE_URL = prod ? `https://${prod}` : "https://signlabadvertising.ae";
