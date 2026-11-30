export const site = {
  name: "Andreas Kristiansen",
  firstName: "Andreas",
  handle: "ankr",
  role: "Software developer",
  location: "Copenhagen, DK",
  description:
    "Andreas Kristiansen is a backend-leaning software developer in Copenhagen, building APIs, developer tooling and small open-source libraries.",
  source: "https://github.com/ankr/ankr.github.io",
} as const;

export type SocialId = "github" | "linkedin" | "npm";

export const socials: { id: SocialId; label: string; href: string }[] = [
  { id: "github", label: "GitHub", href: "https://github.com/ankr" },
  { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/andreas-kristiansen/" },
  { id: "npm", label: "npm", href: "https://www.npmjs.com/~ankr" },
];

export const toolbox = [
  "TypeScript",
  "Node.js",
  "PHP",
  "Laravel",
  "SQL",
  "Docker",
  "GitHub Actions",
  "Bash",
];

export const facts = [
  { label: "Based in", value: "Copenhagen, Denmark" },
  { label: "Coding since", value: "Age 13" },
  { label: "Focus", value: "Backend & developer tooling" },
];
