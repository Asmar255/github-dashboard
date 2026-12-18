export const LANGUAGE_COLORS = {
  TypeScript: "#58a6ff",
  JavaScript: "#d29922",
  "C++": "#f78166",
  HTML: "#3fb950",
  CSS: "#a371f7",
  Python: "#79c0ff",
  Java: "#e3b341",
  C: "#8b949e",
  Other: "#8b949e",
};

export function getLanguageColor(language) {
  return LANGUAGE_COLORS[language] || LANGUAGE_COLORS.Other;
}

export function getLanguageData(repos) {
  if (!repos.length) return [];

  const counts = repos.reduce((acc, repo) => {
    const lang = repo.language || "Other";
    acc[lang] = (acc[lang] || 0) + 1;
    return acc;
  }, {});

  const sorted = Object.entries(counts)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);

  // Keep top 5 languages and group any remainder into "Other"
  const top = sorted.slice(0, 5);
  const rest = sorted.slice(5);
  if (rest.length > 0) {
    const otherTotal = rest.reduce((sum, item) => sum + item.value, 0);
    const existingOther = top.find((item) => item.name === "Other");
    if (existingOther) {
      existingOther.value += otherTotal;
    } else {
      top.push({ name: "Other", value: otherTotal });
    }
  }

  return top.map((item) => ({
    ...item,
    share: Math.round((item.value / repos.length) * 100),
    fill: getLanguageColor(item.name),
  }));
}

export function getTopStarredRepos(repos, limit = 5) {
  return [...repos]
    .sort((a, b) => b.stargazers_count - a.stargazers_count)
    .slice(0, limit)
    .map((repo) => ({
      name: repo.name.length > 14 ? `${repo.name.slice(0, 12)}…` : repo.name,
      fullName: repo.name,
      stars: repo.stargazers_count,
    }));
}

export function formatNumber(num) {
  return Number(num || 0).toLocaleString("en-US");
}

export function formatJoinDate(isoString) {
  if (!isoString) return "";
  const formatted = new Date(isoString).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });
  return `Joined ${formatted}`;
}

export function formatRelativeDate(isoString) {
  if (!isoString) return "";
  const diffMs = Date.now() - new Date(isoString).getTime();
  const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (days <= 0) return "Today";
  if (days === 1) return "1 day ago";
  if (days < 7) return `${days} days ago`;
  const weeks = Math.floor(days / 7);
  if (weeks < 5) return weeks === 1 ? "1 week ago" : `${weeks} weeks ago`;
  const months = Math.floor(days / 30);
  if (months < 12) return months === 1 ? "1 month ago" : `${months} months ago`;

  return new Date(isoString).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}
