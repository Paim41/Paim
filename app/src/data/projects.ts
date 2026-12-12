export const projects = [
  { id: "resume", name: "Resume", access: "public", description: "My professional profile, including education, skills, and experience.", action: "View Resume", href: "/resume", image: "/brand/resume-clay.webp", alt: "" },
  { id: "paimland", name: "PaimLand", access: "public", description: "A creative and interactive portfolio world.", action: "Visit PaimLand", href: "https://portfolio.paim.my", image: "/projects/paimland-icon.png", alt: "Original PaimLand pixel-art icon" },
  { id: "homedroid", name: "Homedroid", access: "private", description: "Private access", image: "/brand/homedroid-icon.webp", alt: "Original Homedroid Android icon" },
  { id: "hermad", name: "Hermad HQ", access: "private", description: "Private access", image: "/brand/hermad-mascot-3d.webp", alt: "Original Hermad chrome robot mascot" },
] as const;
