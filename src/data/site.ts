export const site = {
  name: "Andreas Kristiansen",
  role: "DevOps & software engineer",
  location: "Copenhagen, Denmark",
  description:
    "Andreas Kristiansen is a DevOps and software engineer in Copenhagen: CI/CD, infrastructure and the guardrails that keep client-facing apps doing what they should.",
  source: "https://github.com/ankr/ankr.github.io",
} as const;

export const socials = [
  { label: "GitHub", href: "https://github.com/ankr", display: "github.com/ankr" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/andreas-kristiansen/",
    display: "linkedin.com/in/andreas-kristiansen",
  },
  { label: "npm", href: "https://www.npmjs.com/~ankr", display: "npmjs.com/~ankr" },
];

export const stack: { group: string; items: string[] }[] = [
  { group: "Ship & run", items: ["GitHub Actions", "Docker", "Linux", "Bash", "CI/CD"] },
  { group: "Build", items: ["TypeScript", "Node.js", "PHP", "Laravel", "SQL"] },
];
