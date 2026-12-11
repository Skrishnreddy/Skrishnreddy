// Generates assets/stats.svg and assets/languages.svg from public GitHub data.
// Runs in GitHub Actions (Node 20+) with the workflow's GITHUB_TOKEN. No third-party services.
import { writeFileSync, mkdirSync } from 'node:fs';

const LOGIN = process.env.GH_LOGIN || 'Skrishnreddy';
const TOKEN = process.env.GITHUB_TOKEN;
if (!TOKEN) throw new Error('GITHUB_TOKEN is not set');

async function gql(query, variables = {}) {
  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: { Authorization: `bearer ${TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, variables }),
  });
  const json = await res.json();
  if (json.errors) throw new Error(JSON.stringify(json.errors));
  return json.data;
}

const data = await gql(
  `query($login: String!) {
    user(login: $login) {
      followers { totalCount }
      contributionsCollection {
        contributionCalendar { totalContributions }
        totalCommitContributions
        totalPullRequestContributions
        totalIssueContributions
      }
      repositories(first: 100, ownerAffiliations: OWNER, isFork: false, privacy: PUBLIC) {
        totalCount
        nodes {
          stargazerCount
          languages(first: 10, orderBy: { field: SIZE, direction: DESC }) {
            edges { size node { name color } }
          }
        }
      }
    }
  }`,
  { login: LOGIN },
);

const u = data.user;
const cc = u.contributionsCollection;
const repos = u.repositories.nodes;
const stars = repos.reduce((s, r) => s + r.stargazerCount, 0);

const langTotals = new Map();
for (const r of repos) {
  for (const e of r.languages.edges) {
    const cur = langTotals.get(e.node.name) || { size: 0, color: e.node.color || '#8b949e' };
    cur.size += e.size;
    langTotals.set(e.node.name, cur);
  }
}
const totalBytes = [...langTotals.values()].reduce((s, l) => s + l.size, 0) || 1;
const langs = [...langTotals.entries()]
  .map(([name, v]) => ({ name, color: v.color, pct: (v.size / totalBytes) * 100 }))
  .sort((a, b) => b.pct - a.pct)
  .slice(0, 6);

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const FONT = "-apple-system, 'Segoe UI', Helvetica, Arial, sans-serif";
const frame = (w, h, title, body) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(title)}">
  <rect x="0.5" y="0.5" width="${w - 1}" height="${h - 1}" rx="8" fill="#0d1117" stroke="#30363d"/>
  <text x="24" y="38" font-family="${FONT}" font-size="16" font-weight="600" fill="#f0f6fc">${esc(title)}</text>
${body}
</svg>
`;

// Stats card
const rows = [
  ['Contributions (last 12 months)', cc.contributionCalendar.totalContributions],
  ['Commits (last 12 months)', cc.totalCommitContributions],
  ['Pull requests (last 12 months)', cc.totalPullRequestContributions],
  ['Public repositories', u.repositories.totalCount],
  ['Stars earned', stars],
];
const statsBody = rows
  .map(([label, value], i) => {
    const y = 74 + i * 26;
    return `  <text x="24" y="${y}" font-family="${FONT}" font-size="13" fill="#8b949e">${esc(label)}</text>
  <text x="${430}" y="${y}" font-family="${FONT}" font-size="13" font-weight="600" fill="#f0f6fc" text-anchor="end">${value}</text>`;
  })
  .join('\n');
const updated = new Date().toISOString().slice(0, 10);
const statsSvg = frame(455, 215, 'GitHub activity', statsBody +
  `\n  <text x="24" y="200" font-family="${FONT}" font-size="10" fill="#6e7681">Public data · updated ${updated}</text>`);

// Languages card
const barW = 407;
let x = 24;
const bar = langs
  .map((l) => {
    const w = Math.max(2, (l.pct / 100) * barW);
    const seg = `  <rect x="${x.toFixed(1)}" y="58" width="${w.toFixed(1)}" height="8" fill="${l.color}"/>`;
    x += w;
    return seg;
  })
  .join('\n');
const legend = langs
  .map((l, i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const lx = 24 + col * 210, ly = 96 + row * 26;
    return `  <circle cx="${lx + 5}" cy="${ly - 4}" r="5" fill="${l.color}"/>
  <text x="${lx + 16}" y="${ly}" font-family="${FONT}" font-size="13" fill="#c9d1d9">${esc(l.name)} <tspan fill="#8b949e">${l.pct.toFixed(1)}%</tspan></text>`;
  })
  .join('\n');
const langSvg = frame(455, 215, 'Most-used languages', `  <clipPath id="r"><rect x="24" y="58" width="${barW}" height="8" rx="4"/></clipPath>
  <g clip-path="url(#r)">
${bar}
  </g>
${legend}
  <text x="24" y="200" font-family="${FONT}" font-size="10" fill="#6e7681">By code size across public, non-fork repositories</text>`);

mkdirSync('assets', { recursive: true });
writeFileSync('assets/stats.svg', statsSvg);
writeFileSync('assets/languages.svg', langSvg);
console.log('Wrote assets/stats.svg and assets/languages.svg', { langs: langs.map((l) => l.name) });
