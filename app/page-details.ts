export const pageDetails = {
  "home": {
    "title": "NovAtom Labs | Physical AI for materials discovery",
    "description": "NovAtom Labs is building a self-learning, hyperautomated lab where AI plans experiments, robotics carry them out and every result teaches the next.",
    "openGraphTitle": "NovAtom Labs | Physical AI for materials discovery",
    "openGraphDescription": "NovAtom Labs is building a self-learning, hyperautomated lab where AI plans experiments, robotics carry them out and every result teaches the next."
  },
  "technology": {
    "title": "Self-Driving Lab Technology | NovAtom Labs",
    "description": "Robotic execution, machine perception and active learning in one closed loop, built to turn materials questions into checked evidence.",
    "openGraphTitle": "Self-Driving Lab Technology | NovAtom Labs",
    "openGraphDescription": "Robotic execution, machine perception and active learning in one closed loop, built to turn materials questions into checked evidence."
  },
  "products": {
    "title": "Materials Discovery and Device Simulation Tools | NovAtom Labs",
    "description": "NexCon-03, Kronig and the physical lines NovAtom Labs is building.",
    "openGraphTitle": "Materials Discovery and Device Simulation Tools | NovAtom Labs",
    "openGraphDescription": "NexCon-03, Kronig and the physical lines NovAtom Labs is building."
  },
  "nexcon": {
    "title": "NexCon-03: Semiconductor Materials Screening | NovAtom Labs",
    "description": "NexCon-03 proposes and screens compound semiconductor and dielectric candidates to turn a target property into a shortlist.",
    "openGraphTitle": "NexCon-03: Semiconductor Materials Screening | NovAtom Labs",
    "openGraphDescription": "NexCon-03 proposes and screens compound semiconductor and dielectric candidates to turn a target property into a shortlist."
  },
  "kronig": {
    "title": "Kronig: Semiconductor Device Simulation | NovAtom Labs",
    "description": "Kronig simulates devices from plain-English requests and checks the results using DEVSIM or Synopsys Sentaurus.",
    "openGraphTitle": "Kronig: Semiconductor Device Simulation | NovAtom Labs",
    "openGraphDescription": "Kronig simulates devices from plain-English requests and checks the results using DEVSIM or Synopsys Sentaurus."
  },
  "about": {
    "title": "About NovAtom Labs | Physical AI Research Team",
    "description": "Why we are building a physical AI lab, who we are and who we work with.",
    "openGraphTitle": "About NovAtom Labs | Physical AI Research Team",
    "openGraphDescription": "Why we are building a physical AI lab, who we are and who we work with."
  },
  "contact": {
    "title": "Contact NovAtom Labs | Research Pilots and Access",
    "description": "Tell NovAtom Labs the problem you want to solve and we will reply with what a pilot would involve.",
    "openGraphTitle": "Contact NovAtom Labs | Research Pilots and Access",
    "openGraphDescription": "Tell NovAtom Labs the problem you want to solve and we will reply with what a pilot would involve."
  },
  "privacy": {
    "title": "Privacy policy | NovAtom Labs",
    "description": "How NovAtom Labs handles information submitted through the Request access form, and how to contact us about it.",
    "openGraphTitle": "Privacy policy | NovAtom Labs",
    "openGraphDescription": "How NovAtom Labs handles information submitted through the Request access form."
  },
  "newsroom": {
    "title": "Newsroom | NovAtom Labs Press Coverage and Media Contact",
    "description": "Company news, announcements and press enquiries from NovAtom Labs.",
    "openGraphTitle": "Newsroom | NovAtom Labs Press Coverage and Media Contact",
    "openGraphDescription": "Company news, announcements and press enquiries from NovAtom Labs."
  }
} as const;

export type PageName = keyof typeof pageDetails;


export const siteOrigin = 'https://novatomlabs.com';
export const siteName = 'NovAtom Labs';
export const sitemapPages = ['home', 'technology', 'products', 'nexcon', 'kronig', 'newsroom', 'about', 'contact'] as const satisfies readonly PageName[];

export function pageUrl(name: PageName): string {
  return new URL(name === 'home' ? '/' : `/${name}`, siteOrigin).href;
}
