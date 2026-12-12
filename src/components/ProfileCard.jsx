import React from "react";
export default function ProfileCard() {
  // Task 1: define component data as variables, then inject them with {}
  const name = "Alexander Mercer";
  const jobTitle = "Lead Embedded Systems Engineer";
  const bio =
    "Building IoT architectures, smart hardware, and intelligent embedded solutions. Passionate about robotics, open-source technology, and tech mentorship.";
  const imageUrl =
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500";

  return (
    <article className="profile-card">
      <div className="profile-avatar-wrap">
        <img className="profile-avatar" src={imageUrl} alt={name} />
        <span className="online-dot" aria-label="Online" />
      </div>
      <h3>{name}</h3>
      <p className="profile-role">{jobTitle}</p>
      <div className="profile-meta">
        <span>⌖ Damascus, Syria</span>
        <span>Full-time · Remote</span>
      </div>
      <div className="profile-stats">
        <div><strong>142</strong><span>Projects</span></div>
        <div><strong>8.4k</strong><span>Followers</span></div>
        <div><strong>412</strong><span>Connections</span></div>
      </div>
      <p className="profile-bio">{bio}</p>
      <div className="tags">
        <span>#embedded</span><span>#iot</span><span>#robotics</span><span>#c-cpp</span>
      </div>
      <div className="profile-actions">
        <button className="primary-button">＋ Follow</button>
        <button className="secondary-button">Message</button>
      </div>
    </article>
  );
}
