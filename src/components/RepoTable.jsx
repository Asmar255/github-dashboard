import { useMemo, useState } from "react";
import { ListFilter, Star, GitFork, ExternalLink } from "lucide-react";
import {
  formatNumber,
  formatRelativeDate,
  getLanguageColor,
} from "../utils/helpers";

function RepoTable({ repos }) {
  const [filterText, setFilterText] = useState("");
  const [sortBy, setSortBy] = useState("stars");

  const filteredRepos = useMemo(() => {
    const q = filterText.trim().toLowerCase();

    const filtered = repos.filter((repo) => {
      if (!q) return true;
      const lang = (repo.language || "Other").toLowerCase();
      return repo.name.toLowerCase().includes(q) || lang.includes(q);
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === "updated") {
        return new Date(b.updated_at) - new Date(a.updated_at);
      }
      if (sortBy === "forks") {
        return b.forks_count - a.forks_count;
      }
      return b.stargazers_count - a.stargazers_count;
    });
  }, [repos, filterText, sortBy]);

  return (
    <section className="card repo-section" aria-label="Repositories">
      <div className="repo-toolbar">
        <div className="repo-title-group">
          <h2 className="section-title">Repositories</h2>
          <span className="count-pill">{filteredRepos.length}</span>
        </div>

        <div className="repo-controls">
          <label className="input-with-icon filter-input-wrap">
            <span className="sr-only">Filter repositories</span>
            <ListFilter size={15} className="input-icon" aria-hidden="true" />
            <input
              type="text"
              className="text-input"
              placeholder="Filter repositories..."
              value={filterText}
              onChange={(e) => setFilterText(e.target.value)}
            />
          </label>

          <label className="sort-select-wrap">
            <span className="sr-only">Sort repositories</span>
            <select
              className="select-input"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="stars">Most Stars</option>
              <option value="updated">Recently Updated</option>
              <option value="forks">Most Forks</option>
            </select>
          </label>
        </div>
      </div>

      {filteredRepos.length === 0 ? (
        <div className="empty-state">
          No repositories match &ldquo;{filterText}&rdquo;.
        </div>
      ) : (
        <>
          {/* Desktop & Tablet Table */}
          <div className="table-scroll">
            <table className="repo-table">
              <thead>
                <tr>
                  <th scope="col">Repository Name</th>
                  <th scope="col">Primary Language</th>
                  <th scope="col" className="text-right">Stars</th>
                  <th scope="col" className="text-right hide-tablet">Forks</th>
                  <th scope="col">Last Updated</th>
                  <th scope="col" className="text-right">
                    <span className="sr-only">External Link</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredRepos.map((repo) => {
                  const lang = repo.language || "Other";
                  return (
                    <tr key={repo.id}>
                      <td>
                        <div className="repo-name-cell">
                          <a
                            href={repo.html_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="repo-link"
                          >
                            {repo.name}
                          </a>
                          {repo.description && (
                            <span className="repo-desc" title={repo.description}>
                              {repo.description}
                            </span>
                          )}
                        </div>
                      </td>
                      <td>
                        <span className="lang-pill">
                          <span
                            className="lang-dot"
                            style={{ backgroundColor: getLanguageColor(lang) }}
                            aria-hidden="true"
                          />
                          <span>{lang}</span>
                        </span>
                      </td>
                      <td className="text-right mono-cell">
                        <span className="inline-metric">
                          <Star size={14} className="metric-icon" aria-hidden="true" />
                          <span>{formatNumber(repo.stargazers_count)}</span>
                        </span>
                      </td>
                      <td className="text-right mono-cell hide-tablet">
                        <span className="inline-metric">
                          <GitFork size={14} className="metric-icon" aria-hidden="true" />
                          <span>{formatNumber(repo.forks_count)}</span>
                        </span>
                      </td>
                      <td className="muted-cell">
                        {formatRelativeDate(repo.updated_at)}
                      </td>
                      <td className="text-right">
                        <a
                          href={repo.html_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="icon-link"
                          aria-label={`Open ${repo.name} on GitHub`}
                        >
                          <ExternalLink size={16} aria-hidden="true" />
                        </a>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile Stacked Card List */}
          <ul className="repo-card-list">
            {filteredRepos.map((repo) => {
              const lang = repo.language || "Other";
              return (
                <li key={repo.id} className="repo-card-item">
                  <div className="repo-card-top">
                    <a
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="repo-link"
                    >
                      {repo.name}
                    </a>
                    <a
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="icon-link"
                      aria-label={`Open ${repo.name} on GitHub`}
                    >
                      <ExternalLink size={16} aria-hidden="true" />
                    </a>
                  </div>

                  <div className="repo-card-meta">
                    <span className="meta-item">
                      <span
                        className="lang-dot"
                        style={{ backgroundColor: getLanguageColor(lang) }}
                        aria-hidden="true"
                      />
                      <span className="meta-strong">{lang}</span>
                    </span>
                    <span className="meta-item mono-cell">
                      <Star size={13} className="metric-icon" aria-hidden="true" />
                      <span className="meta-strong">
                        {formatNumber(repo.stargazers_count)}
                      </span>
                    </span>
                    <span className="meta-item mono-cell">
                      <GitFork size={13} className="metric-icon" aria-hidden="true" />
                      <span className="meta-strong">
                        {formatNumber(repo.forks_count)}
                      </span>
                    </span>
                    <span className="meta-date">
                      {formatRelativeDate(repo.updated_at)}
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
        </>
      )}
    </section>
  );
}

export default RepoTable;
