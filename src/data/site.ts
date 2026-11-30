export const site = {
  name: "Andreas Kristiansen",
  firstName: "Andreas",
  handle: "ankr",
  role: "DevOps & software engineer",
  location: "Copenhagen, DK",
  timeZone: "Europe/Copenhagen",
  description:
    "Andreas Kristiansen is a DevOps and software engineer in Copenhagen: CI/CD, infrastructure and the guardrails that keep client-facing apps doing what they should.",
  source: "https://github.com/ankr/ankr.github.io",
} as const;

export type SocialId = "github" | "linkedin" | "npm";

export const socials: { id: SocialId; label: string; href: string }[] = [
  { id: "github", label: "GitHub", href: "https://github.com/ankr" },
  { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/andreas-kristiansen/" },
  { id: "npm", label: "npm", href: "https://www.npmjs.com/~ankr" },
];

/** Scrolling keyword band under the hero. */
export const marquee = [
  "CI/CD pipelines",
  "Infrastructure",
  "Release automation",
  "Observability",
  "Backend systems",
  "Developer experience",
  "Quality gates",
];

export const stack: { group: string; items: string[] }[] = [
  {
    group: "Ship & run",
    items: ["GitHub Actions", "Docker", "Linux", "Bash", "CI/CD"],
  },
  {
    group: "Build",
    items: ["TypeScript", "Node.js", "PHP", "Laravel", "SQL"],
  },
];
