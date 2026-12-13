// Fetches public repos from GitHub on the server.
// Next.js re-checks GitHub every 10 minutes, so a new public repo shows up on its own.

const REVALIDATE_SECONDS = 600;

export async function getRepos(username) {
  const headers = { Accept: "application/vnd.github+json" };
  // Optional: add GITHUB_TOKEN in Vercel env vars for a higher rate limit.
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

  try {
    const res = await fetch(
      `https://api.github.com/users/${username}/repos?per_page=100&sort=pushed&type=owner`,
      { headers, next: { revalidate: REVALIDATE_SECONDS } }
    );
    if (!res.ok) return [];
    const data = await res.json();
    return data
      .filter((r) => !r.private && !r.archived && r.name.toLowerCase() !== username.toLowerCase())
      .map((r) => ({
        id: r.id,
        name: r.name,
        description: r.description,
        url: r.html_url,
        homepage: r.homepage,
        language: r.language,
        stars: r.stargazers_count,
        fork: r.fork,
        pushedAt: r.pushed_at,
      }));
  } catch {
    return [];
  }
}

export function timeAgo(iso) {
  const days = Math.floor((Date.now() - new Date(iso).getTime()) / 86400000);
  if (days < 1) return "today";
  if (days === 1) return "yesterday";
  if (days < 30) return `${days} days ago`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months} month${months > 1 ? "s" : ""} ago`;
  const years = Math.floor(months / 12);
  return `${years} year${years > 1 ? "s" : ""} ago`;
}
