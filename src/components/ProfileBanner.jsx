import { MapPin, Calendar, ExternalLink } from "lucide-react";
import { formatJoinDate } from "../utils/helpers";

function ProfileBanner({ profile }) {
  return (
    <article className="card profile-card">
      <img
        src={profile.avatar_url}
        alt={`${profile.name || profile.login} avatar`}
        className="profile-avatar"
      />

      <div className="profile-header-text">
        <h2 className="profile-name">{profile.name || profile.login}</h2>
        <span className="profile-handle">@{profile.login}</span>
      </div>

      <div className="profile-details">
        {profile.bio && <p className="profile-bio">{profile.bio}</p>}
        <div className="profile-meta">
          {profile.location && (
            <span className="meta-item">
              <MapPin size={15} aria-hidden="true" />
              <span>{profile.location}</span>
            </span>
          )}
          <span className="meta-item">
            <Calendar size={15} aria-hidden="true" />
            <span>{formatJoinDate(profile.created_at)}</span>
          </span>
        </div>
      </div>

      <a
        href={profile.html_url}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-outline profile-action"
      >
        <span>View on GitHub</span>
        <ExternalLink size={15} aria-hidden="true" />
      </a>
    </article>
  );
}

export default ProfileBanner;
