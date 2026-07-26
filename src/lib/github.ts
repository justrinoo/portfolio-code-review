const GITHUB_API = "https://api.github.com";

export interface PR {
  number: number;
  title: string;
  state: string;
  created_at: string;
  updated_at: string;
  closed_at: string | null;
  merged_at: string | null;
  user: { login: string; avatar_url: string };
  html_url: string;
  additions: number;
  deletions: number;
  changed_files: number;
  comments: number;
  review_comments: number;
  body: string | null;
}

export interface RepoInfo {
  name: string;
  full_name: string;
  description: string | null;
  stargazers_count: number;
  forks_count: number;
  open_issues_count: number;
  html_url: string;
  language: string | null;
}

export interface PRMetrics {
  total: number;
  open: number;
  merged: number;
  closed: number;
  avgAdditions: number;
  avgDeletions: number;
  avgChangedFiles: number;
  totalComments: number;
}

const headers = {
  Accept: "application/vnd.github.v3+json",
  "User-Agent": "CodeReviewDashboard/1.0",
};

export async function fetchRepo(repoFull: string): Promise<RepoInfo> {
  const res = await fetch(`${GITHUB_API}/repos/${repoFull}`, { headers, next: { revalidate: 300 } });
  if (!res.ok) throw new Error(`Repo fetch error: ${res.status}`);
  return res.json();
}

export async function fetchPRs(repoFull: string, page = 1): Promise<PR[]> {
  const res = await fetch(
    `${GITHUB_API}/repos/${repoFull}/pulls?state=all&per_page=100&page=${page}`,
    { headers, next: { revalidate: 120 } }
  );
  if (!res.ok) throw new Error(`PR fetch error: ${res.status}`);
  return res.json();
}

export async function fetchPRDetails(repoFull: string, prNumber: number): Promise<PR> {
  const res = await fetch(`${GITHUB_API}/repos/${repoFull}/pulls/${prNumber}`, {
    headers,
    next: { revalidate: 300 },
  });
  if (!res.ok) throw new Error(`PR detail error: ${res.status}`);
  return res.json();
}

export function computeMetrics(prs: PR[]): PRMetrics {
  const merged = prs.filter((p) => p.merged_at);
  const closed = prs.filter((p) => p.state === "closed" && !p.merged_at);
  const open = prs.filter((p) => p.state === "open");

  const withAdditions = prs.filter((p) => p.additions != null);

  return {
    total: prs.length,
    open: open.length,
    merged: merged.length,
    closed: closed.length,
    avgAdditions: withAdditions.length
      ? Math.round(withAdditions.reduce((s, p) => s + p.additions, 0) / withAdditions.length)
      : 0,
    avgDeletions: withAdditions.length
      ? Math.round(withAdditions.reduce((s, p) => s + p.deletions, 0) / withAdditions.length)
      : 0,
    avgChangedFiles: withAdditions.length
      ? Math.round(
          withAdditions.reduce((s, p) => s + p.changed_files, 0) / withAdditions.length
        )
      : 0,
    totalComments: prs.reduce((s, p) => s + (p.comments || 0) + (p.review_comments || 0), 0),
  };
}

export function getActivityByDay(prs: PR[]): { date: string; count: number; merged: number }[] {
  const dayMap = new Map<string, { count: number; merged: number }>();

  for (const pr of prs) {
    const date = pr.created_at.split("T")[0];
    const entry = dayMap.get(date) || { count: 0, merged: 0 };
    entry.count++;
    if (pr.merged_at) entry.merged++;
    dayMap.set(date, entry);
  }

  return Array.from(dayMap.entries())
    .sort((a, b) => a[0].localeCompare(b[0]))
    .slice(-30)
    .map(([date, d]) => ({ date, count: d.count, merged: d.merged }));
}

export const DEFAULT_REPOS = [
  "facebook/react",
  "vercel/next.js",
  "tailwindlabs/tailwindcss",
  "shadcn-ui/ui",
];

export function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}
