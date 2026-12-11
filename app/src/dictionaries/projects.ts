// Public-safe project registry. Private work is intentionally absent from the app.
export const publicProjects = [
  { slug: "paimland", name: "PaimLand", kind: "live", url: "https://portfolio.paim.my", text: {
    en: { description: "The existing interactive portfolio at portfolio.paim.my.", keywords: "portfolio website work" },
    ms: { description: "Portfolio interaktif sedia ada di portfolio.paim.my.", keywords: "portfolio laman web karya" },
  } },
  { slug: "metropolis", name: "METROPOLIS", kind: "concept", url: null, text: {
    en: { description: "A concept for a living digital twin of a computer.", keywords: "concept digital twin computer city" },
    ms: { description: "Konsep kembar digital hidup bagi sebuah komputer.", keywords: "konsep kembar digital komputer bandar" },
  } },
] as const;

export type PublicProject = (typeof publicProjects)[number];
