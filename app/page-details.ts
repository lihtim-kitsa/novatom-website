export const pageDetails = {
  "home": {
    "title": "NovAtom Labs | Physical AI for materials discovery",
    "description": "NovAtom Labs is building a self-learning, hyperautomated lab where AI plans experiments, robotics carry them out and every result teaches the next.",
    "openGraphTitle": "NovAtom Labs | Physical AI for materials discovery",
    "openGraphDescription": "NovAtom Labs is building a self-learning, hyperautomated lab where AI plans experiments, robotics carry them out and every result teaches the next."
  },
  "technology": {
    "title": "The factory | NovAtom Labs",
    "description": "Robotic execution, machine perception and active learning in one closed loop, built to turn materials questions into checked evidence.",
    "openGraphTitle": "The factory | NovAtom Labs",
    "openGraphDescription": "Robotic execution, machine perception and active learning in one closed loop, built to turn materials questions into checked evidence."
  },
  "products": {
    "title": "Products | NovAtom Labs",
    "description": "NexCon-03, Kronig and the physical lines NovAtom Labs is building.",
    "openGraphTitle": "Products | NovAtom Labs",
    "openGraphDescription": "NexCon-03, Kronig and the physical lines NovAtom Labs is building."
  },
  "nexcon": {
    "title": "NexCon-03 | NovAtom Labs",
    "description": "NexCon-03 proposes and screens compound semiconductor and dielectric candidates to turn a target property into a shortlist.",
    "openGraphTitle": "NexCon-03 | NovAtom Labs",
    "openGraphDescription": "NexCon-03 proposes and screens compound semiconductor and dielectric candidates to turn a target property into a shortlist."
  },
  "kronig": {
    "title": "Kronig | NovAtom Labs",
    "description": "Kronig simulates devices from plain-English requests and checks the results using DEVSIM or Synopsys Sentaurus.",
    "openGraphTitle": "Kronig | NovAtom Labs",
    "openGraphDescription": "Kronig simulates devices from plain-English requests and checks the results using DEVSIM or Synopsys Sentaurus."
  },
  "about": {
    "title": "About | NovAtom Labs",
    "description": "Why we are building a physical AI lab, who we are and who we work with.",
    "openGraphTitle": "About | NovAtom Labs",
    "openGraphDescription": "Why we are building a physical AI lab, who we are and who we work with."
  },
  "contact": {
    "title": "Request access | NovAtom Labs",
    "description": "Tell NovAtom Labs the problem you want to solve and we will reply with what a pilot would involve.",
    "openGraphTitle": "Request access | NovAtom Labs",
    "openGraphDescription": "Tell NovAtom Labs the problem you want to solve and we will reply with what a pilot would involve."
  },
  "privacy": {
    "title": "Privacy policy | NovAtom Labs",
    "description": "How NovAtom Labs handles information submitted through the Request access form, and how to contact us about it.",
    "openGraphTitle": "Privacy policy | NovAtom Labs",
    "openGraphDescription": "How NovAtom Labs handles information submitted through the Request access form."
  },
  "newsroom": {
    "title": "Newsroom | NovAtom Labs",
    "description": "Company news, announcements and press enquiries from NovAtom Labs.",
    "openGraphTitle": "Newsroom | NovAtom Labs",
    "openGraphDescription": "Company news, announcements and press enquiries from NovAtom Labs."
  }
} as const;

export type PageName = keyof typeof pageDetails;
