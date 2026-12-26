export const SITE_URL = 'https://zynclo.com'

const DEFAULT_DESCRIPTION =
  'Zynclo builds creative apps: PledgeProof for accountability, Just Apply for job hunting, Zoomify for AI agents, HealthBot for workouts, Tomato Playroom for kids.'

// Head metadata for each route. `prerender` pages ship as full HTML, the rest as an empty shell.
// `title` is for search results and tabs. `socialTitle` replaces it on link previews.
export const PAGES = {
  '/': {
    title: 'Zynclo | Creative Apps for Phone, Desktop, Web & AI Agents',
    socialTitle: 'Zynclo | Software that surprises',
    description: DEFAULT_DESCRIPTION,
    prerender: true,
  },
  '/pledgeproof/terms': {
    title: 'Terms & Conditions | PledgeProof by Zynclo',
    description: 'The terms that apply when you use PledgeProof, the AI-powered accountability app by Zynclo.',
    prerender: true,
  },
  '/pledgeproof/privacy': {
    title: 'Privacy & Data Deletion | PledgeProof by Zynclo',
    description: 'What data PledgeProof collects, how it is used, and how to delete your account and data.',
    prerender: true,
  },
  '/daily-video-uploader': {
    title: 'Daily Video Uploader',
    description: 'Daily Video Uploader is a personal desktop tool its owner uses to upload videos to their own YouTube channel.',
    prerender: true,
  },
  '/daily-video-uploader/privacy': {
    title: 'Privacy Policy | Daily Video Uploader',
    description: 'What Google data Daily Video Uploader accesses, why, where it is stored, who it is shared with and how to delete it.',
    prerender: true,
  },
  '/support': { title: 'Support | Zynclo', description: DEFAULT_DESCRIPTION, noindex: true },
  '/tickets': { title: 'Tickets | Zynclo', description: 'Zynclo support tickets.', noindex: true },
}

export const NOT_FOUND = { title: 'Page not found | Zynclo', description: DEFAULT_DESCRIPTION, noindex: true }

export const pageFor = (pathname) => PAGES[pathname.replace(/\/+$/, '') || '/'] || NOT_FOUND
