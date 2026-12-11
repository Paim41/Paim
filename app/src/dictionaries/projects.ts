// Public-safe project registry. Private work is intentionally absent from the app.
export const publicProjects = [
  { slug: "paimland", name: "PaimLand", kind: "live", url: "https://portfolio.paim.my", description: "The existing interactive portfolio at portfolio.paim.my.", keywords: "portfolio website work" },
  { slug: "metropolis", name: "METROPOLIS", kind: "concept", url: null, description: "A concept for a living digital twin of a computer.", keywords: "concept digital twin computer city" },
] as const;

export type PublicProject = (typeof publicProjects)[number];
