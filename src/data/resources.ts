export type ResourceLink = {
  title: string;
  href: string;
  description: string;
};

export const resourceSections: Array<{ title: string; links: ResourceLink[] }> = [
  {
    title: "Aviation English websites",
    links: [
      { title: "SKYbrary", href: "https://skybrary.aero/", description: "Free aviation safety knowledge base." },
      { title: "FAA", href: "https://www.faa.gov/", description: "US civil aviation authority." },
      { title: "ICAO", href: "https://www.icao.int/", description: "International civil aviation organization." }
    ]
  },
  {
    title: "English learning",
    links: [
      { title: "BBC Learning English", href: "https://www.bbc.co.uk/learningenglish", description: "Free English listening and speaking resources." },
      { title: "British Council LearnEnglish", href: "https://learnenglish.britishcouncil.org/", description: "Grammar, vocabulary, and speaking practice." }
    ]
  },
  {
    title: "Pronunciation and speaking",
    links: [
      { title: "YouGlish", href: "https://youglish.com/", description: "See how words are pronounced in real video clips." },
      { title: "Forvo", href: "https://forvo.com/", description: "Crowdsourced pronunciation examples." }
    ]
  }
];

