import { useEffect, useState } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
} from "recharts";
import {
  formatNumber,
  getLanguageData,
  getTopStarredRepos,
} from "../utils/helpers";

function useMediaQuery(query) {
  const [matches, setMatches] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia(query).matches : false
  );

  useEffect(() => {
    const media = window.matchMedia(query);
    const onChange = (e) => setMatches(e.matches);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, [query]);

  return matches;
}

function BarTooltip({ active, payload }) {
  if (!active || !payload || payload.length === 0) return null;
  const item = payload[0].payload;
  return (
    <div className="chart-tooltip">
      <span className="chart-tooltip-title">{item.fullName}</span>
      <span className="chart-tooltip-value">
        {formatNumber(item.stars)} stars
      </span>
    </div>
  );
}

function DonutTooltip({ active, payload }) {
  if (!active || !payload || payload.length === 0) return null;
  const item = payload[0].payload;
  return (
    <div className="chart-tooltip">
      <span className="chart-tooltip-title">
        {item.name}: {item.share}% ({item.value}{" "}
        {item.value === 1 ? "repo" : "repos"})
      </span>
    </div>
  );
}

function ChartsSection({ repos }) {
  const isMobile = useMediaQuery("(max-width: 640px)");
  const isTablet = useMediaQuery("(min-width: 641px) and (max-width: 1024px)");
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const topRepos = getTopStarredRepos(repos, 5);
  const languageData = getLanguageData(repos);
  const hasStars = topRepos.some((repo) => repo.stars > 0);
  const activeLang =
    hoveredIndex !== null && languageData[hoveredIndex]
      ? languageData[hoveredIndex]
      : languageData[0];

  const barHeight = isMobile ? 220 : isTablet ? 260 : 240;

  return (
    <section className="charts-grid" aria-label="Repository Analytics Charts">
      {/* Bar Chart Card */}
      <article className="card chart-card">
        <div className="card-head">
          <h2 className="section-title">Top 5 Starred Repositories</h2>
          <span className="muted-label">Stars count</span>
        </div>

        <div className="bar-chart-wrap" style={{ height: barHeight }}>
          {!hasStars ? (
            <div className="chart-empty">
              No starred repositories yet for this profile.
            </div>
          ) : isMobile ? (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={topRepos}
                layout="vertical"
                margin={{ top: 4, right: 16, left: 6, bottom: 4 }}
              >
                <CartesianGrid stroke="#21262d" horizontal={false} />
                <XAxis
                  type="number"
                  allowDecimals={false}
                  tick={{ fill: "#8b949e", fontSize: 10, fontFamily: "JetBrains Mono" }}
                  axisLine={{ stroke: "#21262d" }}
                  tickLine={false}
                />
                <YAxis
                  type="category"
                  dataKey="name"
                  width={106}
                  tick={{ fill: "#c9d1d9", fontSize: 11, fontFamily: "Inter" }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip content={<BarTooltip />} cursor={{ fill: "rgba(88, 166, 255, 0.08)" }} />
                <Bar
                  dataKey="stars"
                  fill="#58a6ff"
                  radius={[0, 6, 6, 0]}
                  barSize={20}
                />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={topRepos}
                margin={{ top: 10, right: 12, left: -12, bottom: 8 }}
              >
                <CartesianGrid stroke="#21262d" vertical={false} />
                <XAxis
                  dataKey="name"
                  tick={{ fill: "#8b949e", fontSize: 11, fontFamily: "Inter" }}
                  axisLine={{ stroke: "#21262d" }}
                  tickLine={false}
                />
                <YAxis
                  allowDecimals={false}
                  tick={{ fill: "#8b949e", fontSize: 11, fontFamily: "JetBrains Mono" }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip content={<BarTooltip />} cursor={{ fill: "rgba(88, 166, 255, 0.08)" }} />
                <Bar
                  dataKey="stars"
                  fill="#58a6ff"
                  radius={[6, 6, 0, 0]}
                  maxBarSize={56}
                />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </article>

      {/* Doughnut Chart Card */}
      <article className="card chart-card">
        <div className="card-head">
          <h2 className="section-title">Language Distribution</h2>
          <span className="muted-label">By repo share</span>
        </div>

        {languageData.length === 0 ? (
          <div className="chart-empty">No language data available.</div>
        ) : (
          <div className="donut-layout">
            <div className="donut-wrap">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={languageData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius="62%"
                    outerRadius="90%"
                    paddingAngle={2}
                    stroke="none"
                    onMouseEnter={(_, idx) => setHoveredIndex(idx)}
                    onMouseLeave={() => setHoveredIndex(null)}
                  />
                  <Tooltip content={<DonutTooltip />} />
                </PieChart>
              </ResponsiveContainer>

              {activeLang && (
                <div className="donut-center">
                  <span className="donut-center-value">{activeLang.share}%</span>
                  <span className="donut-center-label">{activeLang.name}</span>
                </div>
              )}
            </div>

            <ul className="language-legend">
              {languageData.map((lang, idx) => (
                <li
                  key={lang.name}
                  className="legend-row"
                  onMouseEnter={() => setHoveredIndex(idx)}
                  onMouseLeave={() => setHoveredIndex(null)}
                >
                  <span className="legend-name-wrap">
                    <span
                      className="lang-dot"
                      style={{ backgroundColor: lang.fill }}
                      aria-hidden="true"
                    />
                    <span className="legend-name">{lang.name}</span>
                  </span>
                  <span className="legend-share">{lang.share}%</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </article>
    </section>
  );
}

export default ChartsSection;
