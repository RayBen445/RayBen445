export type StatsThemeId =
  | 'tokyonight'
  | 'radical'
  | 'gruvbox'
  | 'dracula'
  | 'nord'
  | 'github_dark';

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
  motto: string;
  githubUrl: string;
  allReposUrl: string;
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

export const STATS_THEMES: { id: StatsThemeId; label: string; bgHex: string }[] = [
  { id: 'tokyonight', label: 'Tokyo Night', bgHex: '0d1117' },
  { id: 'github_dark', label: 'GitHub Dark', bgHex: '0d1117' },
  { id: 'radical', label: 'Radical', bgHex: '141321' },
  { id: 'dracula', label: 'Dracula', bgHex: '282a36' },
  { id: 'nord', label: 'Nord', bgHex: '2e3440' },
  { id: 'gruvbox', label: 'Gruvbox', bgHex: '282828' },
];

export const ACCENT_PRESETS: { label: string; hex: string }[] = [
  { label: 'Ocean Blue', hex: '0e75b6' },
  { label: 'Sky Blue', hex: '38bdf8' },
  { label: 'Emerald', hex: '10b981' },
  { label: 'Violet', hex: '8b5cf6' },
  { label: 'Amber', hex: 'f59e0b' },
  { label: 'Crimson', hex: 'ef4444' },
];

export const DEFAULT_PROFILE_CONFIG: ReadmeProfileConfig = {
  username: 'RayBen445',
  role: 'Full-Stack Developer · Economics Student · AI Explorer',
  tagline: 'Turning ideas into practical products and learning in public.',
  motto: 'Clean code. Clear communication. Continuous learning.',
  githubUrl: 'https://github.com/RayBen445',
  allReposUrl: 'https://github.com/RayBen445?tab=repositories',
  headerAlign: 'center',
  accentHex: '0e75b6',
  statsTheme: 'tokyonight',
  skillIconsTheme: 'dark',
  skillIconsList: 'js,ts,python,react,nodejs,express,sqlite,docker,linux,git,vscode,vercel',
  visibility: {
    badges: true,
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
  const color = config.accentHex.replace('#', '') || '0e75b6';
  return [
    {
      label: 'Profile views',
      src: `https://komarev.com/ghpvc/?username=${user}&style=flat-square&color=${color}&label=views`,
      fallbackText: `Profile Views · ${config.username}`,
    },
    {
      label: 'Followers',
      src: `https://img.shields.io/github/followers/${user}?style=flat-square&color=${color}&label=followers`,
      fallbackText: `Followers · ${config.username}`,
    },
    {
      label: 'Total stars',
      src: `https://img.shields.io/github/stars/${user}?style=flat-square&color=${color}&label=stars`,
      fallbackText: `Total Stars · ${config.username}`,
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

export function getStatsCards(config: ReadmeProfileConfig) {
  const user = encodeURIComponent(config.username.trim() || 'RayBen445');
  const theme = config.statsTheme;
  const bgHex = STATS_THEMES.find((t) => t.id === theme)?.bgHex ?? '0d1117';
  const baseGithub = config.githubUrl.trim() || `https://github.com/${user}`;

  return [
    {
      id: 'github-stats',
      title: 'GitHub Stats',
      src: `https://github-readme-stats.vercel.app/api?username=${user}&show_icons=true&theme=${theme}&hide_border=true&bg_color=${bgHex}`,
      fallbackSummary: 'View commits, PRs, issues, and stars on GitHub',
      href: baseGithub,
    },
    {
      id: 'top-langs',
      title: 'Top Languages',
      src: `https://github-readme-stats.vercel.app/api/top-langs/?username=${user}&layout=compact&theme=${theme}&hide_border=true&bg_color=${bgHex}`,
      fallbackSummary: config.techStack[0]?.items || 'Languages overview',
      href: config.allReposUrl || `${baseGithub}?tab=repositories`,
    },
    {
      id: 'streak-stats',
      title: 'Contribution Streak',
      src: `https://github-readme-streak-stats.herokuapp.com/?user=${user}&theme=${theme}&hide_border=true&background=${bgHex}`,
      fallbackSummary: `Explore contribution activity on ${config.username}`,
      href: baseGithub,
    },
  ];
}

export function generateReadmeMarkdown(config: ReadmeProfileConfig): string {
  const sections: string[] = [];
  const alignAttr = config.headerAlign === 'center' ? ' align="center"' : '';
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

  sections.push(
    `<div${alignAttr}>

# ${config.username.trim() || 'RayBen445'}

**${config.role.trim()}**

*${config.tagline.trim()}*
${linksHtml ? `\n<p>\n${linksHtml}\n</p>\n` : ''}${badgesHtml}
</div>`
  );

  if (config.visibility.about && config.aboutItems.length > 0) {
    const aboutLines = config.aboutItems
      .filter((item) => item.detail.trim())
      .map((item) => `- ${item.detail.trim()}`)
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
      ? `\n\n<p>\n  <img src="${skillIconsUrl}" height="40" alt="Tech stack icons" />\n</p>`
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
        return `| ${nameCell} | ${p.description.trim()} |`;
      })
      .join('\n');

    const allReposLine = config.allReposUrl.trim()
      ? `\n\n→ [View all repositories](${config.allReposUrl.trim()})`
      : '';

    sections.push(
      `### Featured Projects\n\n| Project | Description |\n| :--- | :--- |\n${rows}${allReposLine}`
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
      `### GitHub Stats\n\n<p align="center">\n  <img src="${statsCards[0].src}" height="160" alt="GitHub stats" />\n  <img src="${statsCards[1].src}" height="160" alt="Top languages" />\n</p>\n\n<p align="center">\n  <img src="${statsCards[2].src}" alt="GitHub streak" />\n</p>`
    );
  }

  if (config.motto.trim()) {
    sections.push(`<div${alignAttr}>\n\n*${config.motto.trim()}*\n\n</div>`);
  }

  return `${sections.join('\n\n---\n\n')}\n`;
}
