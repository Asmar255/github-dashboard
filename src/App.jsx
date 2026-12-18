import { useEffect, useState } from "react";
import { AlertCircle } from "lucide-react";
import Header from "./components/Header";
import ProfileBanner from "./components/ProfileBanner";
import StatsGrid from "./components/StatsGrid";
import ChartsSection from "./components/ChartsSection";
import RepoTable from "./components/RepoTable";
import "./App.css";

function App() {
  const [username, setUsername] = useState("Asmar255");
  const [profile, setProfile] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function fetchGitHubData() {
      setLoading(true);
      setError("");

      try {
        const [profileRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
            signal: controller.signal,
          }),
          fetch(
            `https://api.github.com/users/${encodeURIComponent(
              username
            )}/repos?per_page=100&sort=updated`,
            { signal: controller.signal }
          ),
        ]);

        if (profileRes.status === 404) {
          throw new Error(`User "${username}" was not found on GitHub.`);
        }
        if (profileRes.status === 403 || reposRes.status === 403) {
          throw new Error(
            "GitHub API rate limit reached (60 requests/hour). Please try again shortly."
          );
        }
        if (!profileRes.ok || !reposRes.ok) {
          throw new Error("Could not load GitHub data right now. Please try again.");
        }

        const [profileData, reposData] = await Promise.all([
          profileRes.json(),
          reposRes.json(),
        ]);

        setProfile(profileData);
        setRepos(Array.isArray(reposData) ? reposData : []);
      } catch (err) {
        if (err.name === "AbortError") return;
        setError(err.message);
        setProfile(null);
        setRepos([]);
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchGitHubData();
    return () => controller.abort();
  }, [username]);

  const totalStars = repos.reduce((sum, repo) => sum + repo.stargazers_count, 0);
  const totalForks = repos.reduce((sum, repo) => sum + repo.forks_count, 0);

  return (
    <div className="app-shell">
      <Header onSearch={setUsername} loading={loading} />

      <main className="container main-content">
        {loading && (
          <div className="card status-card">
            <div className="spinner" aria-hidden="true" />
            <p className="status-text">Loading GitHub data for @{username}...</p>
          </div>
        )}

        {!loading && error && (
          <div className="error-banner" role="alert">
            <AlertCircle size={18} aria-hidden="true" />
            <span>{error}</span>
          </div>
        )}

        {!loading && !error && profile && (
          <>
            <section className="overview-section" aria-label="Developer Profile and Key Metrics">
              <ProfileBanner profile={profile} />
              <StatsGrid
                profile={profile}
                totalStars={totalStars}
                totalForks={totalForks}
              />
            </section>

            {repos.length === 0 ? (
              <div className="card empty-state">
                @{profile.login} has no public repositories yet.
              </div>
            ) : (
              <>
                <ChartsSection repos={repos} />
                <RepoTable repos={repos} />
              </>
            )}
          </>
        )}
      </main>
    </div>
  );
}

export default App;
