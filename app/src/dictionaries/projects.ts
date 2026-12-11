// Public-safe project registry. Private work is intentionally absent from the app.
export const publicProjects = [
  { slug: "paimland", name: "PaimLand", kind: "live", url: "https://portfolio.paim.my" },
  { slug: "metropolis", name: "METROPOLIS", kind: "concept", url: null },
] as const;

export type PublicProject = (typeof publicProjects)[number];
