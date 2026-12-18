import { FolderOpen, Users, Star, GitFork } from "lucide-react";
import { formatNumber } from "../utils/helpers";

function StatsGrid({ profile, totalStars, totalForks }) {
  const stats = [
    {
      label: "Public Repos",
      value: formatNumber(profile.public_repos),
      icon: FolderOpen,
      iconClass: "kpi-icon",
    },
    {
      label: "Followers",
      value: formatNumber(profile.followers),
      icon: Users,
      iconClass: "kpi-icon",
    },
    {
      label: "Total Stars",
      value: formatNumber(totalStars),
      icon: Star,
      iconClass: "kpi-icon kpi-icon-star",
    },
    {
      label: "Total Forks",
      value: formatNumber(totalForks),
      icon: GitFork,
      iconClass: "kpi-icon",
    },
  ];

  return (
    <div className="stats-grid">
      {stats.map((item) => {
        const Icon = item.icon;
        return (
          <article key={item.label} className="card kpi-card">
            <div className="kpi-header">
              <span className="kpi-label">{item.label}</span>
              <Icon size={17} className={item.iconClass} aria-hidden="true" />
            </div>
            <span className="kpi-value">{item.value}</span>
          </article>
        );
      })}
    </div>
  );
}

export default StatsGrid;
