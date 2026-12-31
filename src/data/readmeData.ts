export type StatsThemeId =
  | 'tokyonight'
  | 'radical'
  | 'gruvbox'
  | 'dracula'
  | 'nord_dark'
  | 'github_dark';

export type ReadmePresetId = 'modern' | 'terminal' | 'classic';

export interface SocialLink {
  label: string;
  href: string;
}

export interface AboutItem {
  title: string;
  detail: string;
}

export interface TechArea {
  area: string;
  items: string;
}

export interface FeaturedProject {
  name: string;
  url: string;
  description: string;
  category: string;
}

export interface SectionVisibility {
  badges: boolean;
  codeBlock: boolean;
  about: boolean;
  techStack: boolean;
  skillIcons: boolean;
  projects: boolean;
  focus: boolean;
  stats: boolean;
}

export interface ReadmeProfileConfig {
  username: string;
  role: string;
  tagline: string;
  education: string;
  motto: string;
  githubUrl: string;
  allReposUrl: string;
  readmePreset: ReadmePresetId;
  headerAlign: 'center' | 'left';
  accentHex: string;
  statsTheme: StatsThemeId;
  skillIconsTheme: 'dark' | 'light';
  skillIconsList: string;
  visibility: SectionVisibility;
  socialLinks: SocialLink[];
  aboutItems: AboutItem[];
  techStack: TechArea[];
  featuredProjects: FeaturedProject[];
  currentFocus: string[];
}

export const README_PRESETS: { id: ReadmePresetId; label: string; description: string }[] = [
  {
    id: 'modern',
    label: 'Modern Developer',
    description: 'Typing header, code bio block, badges, skill icons, and full stats.',
  },
  {
    id: 'terminal',
    label: 'Minimal Terminal',
    description: 'Left-aligned editorial Markdown with code bio and clean tables.',
  },
  {
    id: 'classic',
    label: 'Clean Classic',
    description: 'Refined classic centered layout with tables and stats.',
  },
];

export const STATS_THEMES: {
  id: StatsThemeId;
  label: string;
  bgHex: string;
  streakTheme: string;
  graphTheme: string;
}[] = [
  {
    id: 'tokyonight',
    label: 'Tokyo Night',
    bgHex: '0d1117',
    streakTheme: 'tokyonight',
    graphTheme: 'tokyo-night',
  },
  {
    id: 'github_dark',
    label: 'GitHub Dark',
    bgHex: '0d1117',
    streakTheme: 'github-dark',
    graphTheme: 'github-compact',
  },
  {
    id: 'radical',
    label: 'Radical',
    bgHex: '141321',
    streakTheme: 'radical',
    graphTheme: 'react-dark',
  },
  {
    id: 'dracula',
    label: 'Dracula',
    bgHex: '282a36',
    streakTheme: 'dracula',
    graphTheme: 'dracula',
  },
  {
    id: 'nord_dark',
    label: 'Nord',
    bgHex: '2e3440',
    streakTheme: 'nord',
    graphTheme: 'nord',
  },
  {
    id: 'gruvbox',
    label: 'Gruvbox',
    bgHex: '282828',
    streakTheme: 'gruvbox',
    graphTheme: 'gruvbox',
  },
];

export const ACCENT_PRESETS: { label: string; hex: string }[] = [
  { label: 'Sky Blue', hex: '38bdf8' },
  { label: 'Ocean Blue', hex: '0e75b6' },
  { label: 'Emerald', hex: '10b981' },
  { label: 'Violet', hex: '8b5cf6' },
  { label: 'Amber', hex: 'f59e0b' },
  { label: 'Crimson', hex: 'ef4444' },
];

export const DEFAULT_PROFILE_CONFIG: ReadmeProfileConfig = {
  username: 'RayBen445',
  role: 'Full-Stack Developer · Economics Student · AI Explorer',
  tagline: 'Turning ideas into practical products and learning in public.',
  education: 'Economics @ LAUTECH',
  motto: 'Clean code. Clear communication. Continuous learning.',
  githubUrl: 'https://github.com/RayBen445',
  allReposUrl: 'https://github.com/RayBen445?tab=repositories',
  readmePreset: 'modern',
  headerAlign: 'center',
  accentHex: '38bdf8',
  statsTheme: 'tokyonight',
  skillIconsTheme: 'dark',
  skillIconsList: 'js,ts,python,react,nodejs,express,sqlite,docker,linux,git,vscode,vercel',
  visibility: {
    badges: true,
    codeBlock: true,
    about: true,
    techStack: true,
    skillIcons: true,
    projects: true,
    focus: true,
    stats: true,
  },
  socialLinks: [
    { label: 'Website', href: 'https://iamrayben.vercel.app' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/rayben445' },
    { label: 'Twitter', href: 'https://twitter.com/RayBen445' },
    { label: 'Dev.to', href: 'https://dev.to/rayben445' },
    { label: 'Medium', href: 'https://medium.com/@rayben445' },
    { label: 'Email', href: 'mailto:oladoyeheritage445@gmail.com' },
  ],
  aboutItems: [
    {
      title: 'Economics & Technology',
      detail: 'Economics student at LAUTECH, exploring the intersection of technology + economics.',
    },
    {
      title: 'AI Workflows & Automations',
      detail: 'Building AI-powered bots, multi-AI workflows, and practical automations.',
    },
    {
      title: 'Full-Stack & EdTech',
      detail: 'Focused on full-stack web apps, scalable APIs, and developer/education-tech tools.',
    },
  ],
  techStack: [
    {
      area: 'Languages',
      items: 'JavaScript, TypeScript, Python, SQL, HTML, CSS',
    },
    {
      area: 'Frontend',
      items: 'React, Vite',
    },
    {
      area: 'Backend',
      items: 'Node.js, Express, REST APIs',
    },
    {
      area: 'Data & Infra',
      items: 'SQLite, Docker, Linux, Vercel',
    },
  ],
  featuredProjects: [
    {
      name: 'Log-To-Card-',
      url: 'https://github.com/RayBen445/Log-To-Card-',
      description: 'A place to store and organize ideas.',
      category: 'Productivity · Web App',
    },
    {
      name: 'Oladoye-Author-Media',
      url: 'https://github.com/RayBen445/Oladoye-Author-Media',
      description: 'Platform for authors to showcase books, share blog posts, and connect with readers.',
      category: 'Publishing · Full-Stack',
    },
    {
      name: 'econ-cli',
      url: 'https://github.com/RayBen445/econ-cli',
      description: 'Economics-focused CLI tool.',
      category: 'Economics · CLI',
    },
    {
      name: 'mathguru',
      url: 'https://github.com/RayBen445/mathguru',
      description: 'Interactive math tool built with JavaScript.',
      category: 'Education · JavaScript',
    },
  ],
  currentFocus: [
    'Multi-AI bot workflows and integrations',
    'Scalable API patterns for automation projects',
    'Education-tech tools for student communities',
    'Open-source collaboration and clean documentation',
  ],
};

export function getBadgeUrls(config: ReadmeProfileConfig) {
  const user = encodeURIComponent(config.username.trim() || 'RayBen445');
  const color = config.accentHex.replace('#', '') || '38bdf8';
  return [
    {
      label: 'Followers',
      src: `https://img.shields.io/github/followers/${user}?style=flat-square&color=${color}&label=followers`,
      fallbackText: `Followers · ${config.username}`,
    },
    {
      label: 'Total stars',
      src: `https://img.shields.io/github/stars/${user}?style=flat-square&color=${color}&label=stars`,
      fallbackText: `Stars · ${config.username}`,
    },
  ];
}

export function getSkillIconsUrl(config: ReadmeProfileConfig): string {
  const icons = config.skillIconsList
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
    .join(',');
  return `https://skillicons.dev/icons?i=${icons || 'js,ts,react'}&theme=${config.skillIconsTheme}`;
}

export function getTypingSvgUrl(config: ReadmeProfileConfig): string {
  const color = config.accentHex.replace('#', '') || '38bdf8';
  const lines = [
    `Hi, I'm ${config.username.trim() || 'RayBen445'}`,
    config.role.trim() || 'Full-Stack Developer',
    config.tagline.trim() || 'Turning ideas into practical products',
  ]
    .map((line) => encodeURIComponent(line))
    .join(';');

  return `https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=600&size=22&duration=3200&pause=900&color=${color}&center=${config.headerAlign === 'center' ? 'true' : 'false'}&vCenter=true&width=640&lines=${lines}`;
}

export function getStatsCards(config: ReadmeProfileConfig) {
  const user = encodeURIComponent(config.username.trim() || 'RayBen445');
  const themeMeta =
    STATS_THEMES.find((t) => t.id === config.statsTheme) ?? STATS_THEMES[0];
  const baseGithub = config.githubUrl.trim() || `https://github.com/${user}`;

  return [
    {
      id: 'github-stats',
      title: 'GitHub Stats',
      src: `https://github-profile-summary-cards.vercel.app/api/cards/stats?username=${user}&theme=${themeMeta.id}`,
      fallbackSummary: 'Commits, pull requests, issues, and repository stars',
      href: baseGithub,
    },
    {
      id: 'top-langs',
      title: 'Top Languages',
      src: `https://github-profile-summary-cards.vercel.app/api/cards/repos-per-language?username=${user}&theme=${themeMeta.id}`,
      fallbackSummary: config.techStack[0]?.items || 'Languages overview',
      href: config.allReposUrl || `${baseGithub}?tab=repositories`,
    },
    {
      id: 'streak-stats',
      title: 'Contribution Streak',
      src: `https://github-readme-streak-stats.herokuapp.com/?user=${user}&theme=${themeMeta.streakTheme}&hide_border=true&background=${themeMeta.bgHex}`,
      fallbackSummary: `Contribution streak for ${config.username}`,
      href: baseGithub,
    },
    {
      id: 'activity-graph',
      title: 'Activity Graph',
      src: `https://github-readme-activity-graph.vercel.app/graph?username=${user}&theme=${themeMeta.graphTheme}&hide_border=true&bg_color=${themeMeta.bgHex}`,
      fallbackSummary: `Contribution activity graph for ${config.username}`,
      href: baseGithub,
    },
  ];
}

export function generateProfileCodeBlock(config: ReadmeProfileConfig): string {
  const langs = (config.techStack[0]?.items || 'TypeScript, Python')
    .split(',')
    .map((s) => `"${s.trim()}"`)
    .filter((s) => s !== '""')
    .slice(0, 6)
    .join(', ');

  const focusList = config.currentFocus
    .filter((f) => f.trim())
    .slice(0, 3)
    .map((f) => `    "${f.trim()}"`)
    .join(',\n');

  return `const ${(config.username || 'rayben').toLowerCase().replace(/[^a-z0-9]/g, '')} = {
  handle: "${config.username.trim() || 'RayBen445'}",
  role: "${config.role.trim()}",
  education: "${config.education.trim()}",
  languages: [${langs}],
  building: [
${focusList}
  ],
  workflow: "idea -> build -> debug -> 'It works!' -> repeat",
  motto: "${config.motto.trim()}"
};`;
}

export function generateReadmeMarkdown(config: ReadmeProfileConfig): string {
  const sections: string[] = [];
  const isTerminal = config.readmePreset === 'terminal';
  const isModern = config.readmePreset === 'modern';
  const alignAttr = !isTerminal && config.headerAlign === 'center' ? ' align="center"' : '';
  const badges = getBadgeUrls(config);
  const skillIconsUrl = getSkillIconsUrl(config);
  const statsCards = getStatsCards(config);

  const linksHtml = config.socialLinks
    .filter((l) => l.label.trim() && l.href.trim())
    .map((l) => `  <a href="${l.href.trim()}">${l.label.trim()}</a>`)
    .join(' ·\n');

  const badgesHtml = config.visibility.badges
    ? `\n<p>\n${badges.map((b) => `  <img src="${b.src}" alt="${b.label}" />`).join('\n')}\n</p>\n`
    : '';

  const typingBanner = isModern
    ? `\n<p${alignAttr}>\n  <img src="${getTypingSvgUrl(config)}" alt="${config.username} typing banner" />\n</p>\n`
    : '';

  sections.push(
    `<div${alignAttr}>

# ${config.username.trim() || 'RayBen445'}

**${config.role.trim()}**

*${config.tagline.trim()}*
${typingBanner}${linksHtml ? `\n<p>\n${linksHtml}\n</p>\n` : ''}${badgesHtml}
</div>`
  );

  if (config.visibility.codeBlock) {
    sections.push(`### Profile Snapshot\n\n\`\`\`ts\n${generateProfileCodeBlock(config)}\n\`\`\``);
  }

  if (config.visibility.about && config.aboutItems.length > 0) {
    const aboutLines = config.aboutItems
      .filter((item) => item.detail.trim())
      .map((item) => `- **${item.title.trim()}:** ${item.detail.trim()}`)
      .join('\n');
    if (aboutLines) {
      sections.push(`### About\n\n${aboutLines}`);
    }
  }

  if (config.visibility.techStack && config.techStack.length > 0) {
    const rows = config.techStack
      .filter((t) => t.area.trim() && t.items.trim())
      .map((t) => `| **${t.area.trim()}** | ${t.items.trim()} |`)
      .join('\n');

    const iconsBlock = config.visibility.skillIcons
      ? `\n\n<p${alignAttr}>\n  <img src="${skillIconsUrl}" height="40" alt="Tech stack icons" />\n</p>`
      : '';

    sections.push(
      `### Tech Stack\n\n| Area | Technologies |\n| :--- | :--- |\n${rows}${iconsBlock}`
    );
  }

  if (config.visibility.projects && config.featuredProjects.length > 0) {
    const rows = config.featuredProjects
      .filter((p) => p.name.trim())
      .map((p) => {
        const nameCell = p.url.trim() ? `[**${p.name.trim()}**](${p.url.trim()})` : `**${p.name.trim()}**`;
        return `| ${nameCell} | ${p.category.trim()} | ${p.description.trim()} |`;
      })
      .join('\n');

    const allReposLine = config.allReposUrl.trim()
      ? `\n\n→ [View all repositories](${config.allReposUrl.trim()})`
      : '';

    sections.push(
      `### Featured Projects\n\n| Project | Focus | Description |\n| :--- | :--- | :--- |\n${rows}${allReposLine}`
    );
  }

  if (config.visibility.focus && config.currentFocus.length > 0) {
    const focusLines = config.currentFocus
      .filter((f) => f.trim())
      .map((f) => `- ${f.trim()}`)
      .join('\n');
    if (focusLines) {
      sections.push(`### Current Focus\n\n${focusLines}`);
    }
  }

  if (config.visibility.stats) {
    sections.push(
      `### GitHub Analytics\n\n<p align="center">\n  <img src="${statsCards[0].src}" height="175" alt="GitHub stats" />\n  <img src="${statsCards[1].src}" height="175" alt="Top languages" />\n</p>\n\n<p align="center">\n  <img src="${statsCards[2].src}" alt="GitHub streak" />\n</p>\n\n<p align="center">\n  <img src="${statsCards[3].src}" alt="Contribution activity graph" />\n</p>`
    );
  }

  if (config.motto.trim()) {
    sections.push(`<div${alignAttr}>\n\n*${config.motto.trim()}*\n\n</div>`);
  }

  return `${sections.join('\n\n---\n\n')}\n`;
}
