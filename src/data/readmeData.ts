export interface SocialLink {
  label: string;
  href: string;
}

export interface BadgeImage {
  label: string;
  src: string;
  fallbackText: string;
}

export interface TechArea {
  area: string;
  items: string[];
}

export interface FeaturedProject {
  name: string;
  url: string;
  description: string;
  category: string;
}

export interface StatsCard {
  id: string;
  title: string;
  src: string;
  fallbackSummary: string;
  href: string;
}

export const PROFILE = {
  username: 'RayBen445',
  role: 'Full-Stack Developer · Economics Student · AI Explorer',
  tagline: 'Turning ideas into practical products and learning in public.',
  motto: 'Clean code. Clear communication. Continuous learning.',
  githubUrl: 'https://github.com/RayBen445',
  allReposUrl: 'https://github.com/RayBen445?tab=repositories',
};

export const SOCIAL_LINKS: SocialLink[] = [
  { label: 'Website', href: 'https://iamrayben.vercel.app' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/rayben445' },
  { label: 'Twitter', href: 'https://twitter.com/RayBen445' },
  { label: 'Dev.to', href: 'https://dev.to/rayben445' },
  { label: 'Medium', href: 'https://medium.com/@rayben445' },
  { label: 'Email', href: 'mailto:oladoyeheritage445@gmail.com' },
];

export const PROFILE_BADGES: BadgeImage[] = [
  {
    label: 'Profile views',
    src: 'https://komarev.com/ghpvc/?username=RayBen445&style=flat-square&color=0e75b6&label=views',
    fallbackText: 'GitHub Profile Views · RayBen445',
  },
  {
    label: 'Followers',
    src: 'https://img.shields.io/github/followers/RayBen445?style=flat-square&color=0e75b6&label=followers',
    fallbackText: 'GitHub Followers · RayBen445',
  },
  {
    label: 'Total stars',
    src: 'https://img.shields.io/github/stars/RayBen445?style=flat-square&color=0e75b6&label=stars',
    fallbackText: 'GitHub Stars · RayBen445',
  },
];

export const ABOUT_ITEMS: { title: string; detail: string }[] = [
  {
    title: 'Economics & Technology',
    detail: 'Economics student at LAUTECH, exploring the intersection of technology and economics.',
  },
  {
    title: 'AI Workflows & Automations',
    detail: 'Building AI-powered bots, multi-AI workflows, and practical automations.',
  },
  {
    title: 'Full-Stack & EdTech',
    detail: 'Focused on full-stack web apps, scalable APIs, and developer/education-tech tools.',
  },
];

export const TECH_STACK: TechArea[] = [
  {
    area: 'Languages',
    items: ['JavaScript', 'TypeScript', 'Python', 'SQL', 'HTML', 'CSS'],
  },
  {
    area: 'Frontend',
    items: ['React', 'Vite'],
  },
  {
    area: 'Backend',
    items: ['Node.js', 'Express', 'REST APIs'],
  },
  {
    area: 'Data & Infra',
    items: ['SQLite', 'Docker', 'Linux', 'Vercel'],
  },
];

export const SKILL_ICONS_URL =
  'https://skillicons.dev/icons?i=js,ts,python,react,nodejs,express,sqlite,docker,linux,git,vscode,vercel&theme=dark';

export const FEATURED_PROJECTS: FeaturedProject[] = [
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
];

export const CURRENT_FOCUS: string[] = [
  'Multi-AI bot workflows and integrations',
  'Scalable API patterns for automation projects',
  'Education-tech tools for student communities',
  'Open-source collaboration and clean documentation',
];

export const STATS_CARDS: StatsCard[] = [
  {
    id: 'github-stats',
    title: 'GitHub Stats',
    src: 'https://github-readme-stats.vercel.app/api?username=RayBen445&show_icons=true&theme=tokyonight&hide_border=true&bg_color=0d1117',
    fallbackSummary: 'View commits, PRs, issues, and stars on GitHub',
    href: 'https://github.com/RayBen445',
  },
  {
    id: 'top-langs',
    title: 'Top Languages',
    src: 'https://github-readme-stats.vercel.app/api/top-langs/?username=RayBen445&layout=compact&theme=tokyonight&hide_border=true&bg_color=0d1117',
    fallbackSummary: 'JavaScript · TypeScript · Python · SQL · HTML · CSS',
    href: 'https://github.com/RayBen445?tab=repositories',
  },
  {
    id: 'streak-stats',
    title: 'Contribution Streak',
    src: 'https://github-readme-streak-stats.herokuapp.com/?user=RayBen445&theme=tokyonight&hide_border=true&background=0d1117',
    fallbackSummary: 'Explore contribution activity on RayBen445 GitHub profile',
    href: 'https://github.com/RayBen445',
  },
];

export const INITIAL_README_MARKDOWN = `<div align="center">

# RayBen445

**Full-Stack Developer · Economics Student · AI Explorer**

*Turning ideas into practical products and learning in public.*

<p>
  <a href="https://iamrayben.vercel.app">Website</a> ·
  <a href="https://linkedin.com/in/rayben445">LinkedIn</a> ·
  <a href="https://twitter.com/RayBen445">Twitter</a> ·
  <a href="https://dev.to/rayben445">Dev.to</a> ·
  <a href="https://medium.com/@rayben445">Medium</a> ·
  <a href="mailto:oladoyeheritage445@gmail.com">Email</a>
</p>

<p>
  <img src="https://komarev.com/ghpvc/?username=RayBen445&style=flat-square&color=0e75b6&label=views" alt="Profile views" />
  <img src="https://img.shields.io/github/followers/RayBen445?style=flat-square&color=0e75b6&label=followers" alt="Followers" />
  <img src="https://img.shields.io/github/stars/RayBen445?style=flat-square&color=0e75b6&label=stars" alt="Total stars" />
</p>

</div>

---

### About

- 🎓 Economics student at **LAUTECH**, exploring the intersection of **technology + economics**
- 🤖 Building AI-powered bots, multi-AI workflows, and practical automations
- 🌐 Focused on full-stack web apps, scalable APIs, and developer/education-tech tools

---

### Tech Stack

| Area | Technologies |
| :--- | :--- |
| **Languages** | JavaScript, TypeScript, Python, SQL, HTML, CSS |
| **Frontend** | React, Vite |
| **Backend** | Node.js, Express, REST APIs |
| **Data & Infra** | SQLite, Docker, Linux, Vercel |

<p>
  <img src="https://skillicons.dev/icons?i=js,ts,python,react,nodejs,express,sqlite,docker,linux,git,vscode,vercel&theme=dark" height="40" alt="Tech stack icons" />
</p>

---

### Featured Projects

| Project | Description |
| :--- | :--- |
| [**Log-To-Card-**](https://github.com/RayBen445/Log-To-Card-) | A place to store and organize ideas. |
| [**Oladoye-Author-Media**](https://github.com/RayBen445/Oladoye-Author-Media) | Platform for authors to showcase books, share blog posts, and connect with readers. |
| [**econ-cli**](https://github.com/RayBen445/econ-cli) | Economics-focused CLI tool. |
| [**mathguru**](https://github.com/RayBen445/mathguru) | Interactive math tool built with JavaScript. |

→ [View all repositories](https://github.com/RayBen445?tab=repositories)

---

### Current Focus

- Multi-AI bot workflows and integrations
- Scalable API patterns for automation projects
- Education-tech tools for student communities
- Open-source collaboration and clean documentation

---

### GitHub Stats

<p align="center">
  <img src="https://github-readme-stats.vercel.app/api?username=RayBen445&show_icons=true&theme=tokyonight&hide_border=true&bg_color=0d1117" height="160" alt="GitHub stats" />
  <img src="https://github-readme-stats.vercel.app/api/top-langs/?username=RayBen445&layout=compact&theme=tokyonight&hide_border=true&bg_color=0d1117" height="160" alt="Top languages" />
</p>

<p align="center">
  <img src="https://github-readme-streak-stats.herokuapp.com/?user=RayBen445&theme=tokyonight&hide_border=true&background=0d1117" alt="GitHub streak" />
</p>

---

<div align="center">

*Clean code. Clear communication. Continuous learning.*

</div>
`;
