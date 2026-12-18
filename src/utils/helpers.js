export const LANGUAGE_COLORS = {
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  "C++": "#f34b7d",
  C: "#555555",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Python: "#3572A5",
  Java: "#b07219",
  Other: "#8b949e",
};

export function getLanguageColor(language) {
  return LANGUAGE_COLORS[language] || LANGUAGE_COLORS.Other;
}

export function getLanguageData(repos) {
  const counts = repos.reduce((acc, repo) => {
    const lang = repo.language || "Other";
    acc[lang] = (acc[lang] || 0) + 1;
    return acc;
  }, {});

  return Object.entries(counts)
    .map(([name, value]) => ({
      name,
      value,
      color: getLanguageColor(name),
    }))
    .sort((a, b) => b.value - a.value);
}

export function getTopStarredRepos(repos, limit = 5) {
  return [...repos]
    .sort((a, b) => b.stargazers_count - a.stargazers_count)
    .slice(0, limit)
    .map((repo) => ({
      name: repo.name.length > 16 ? `${repo.name.slice(0, 14)}…` : repo.name,
      fullName: repo.name,
      stars: repo.stargazers_count,
    }));
}

export function formatDate(isoString) {
  return new Date(isoString).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}
