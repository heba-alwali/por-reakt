import React from "react";
// Task 3: one reusable card receives a member object.
export default function MemberCard({ member }) {
  const { name, role, department, email, avatar } = member;

  return (
    <article className="member-card">
      <img className="member-avatar" src={avatar} alt={name} />
      <h3>{name}</h3>
      <span className={`role-badge ${role.toLowerCase().replace(/[^a-z]+/g, "-")}`}>
        {role}
      </span>
      <p className="member-department">{department} <span>•</span> Damascus / Remote</p>
      <a className="member-email" href={`mailto:${email}`}>✉ {email}</a>
      <div className="member-status"><span /> Active</div>
      <div className="member-actions">
        <button className="secondary-button">View Profile</button>
        <button className="secondary-button">Send Message</button>
        <button className="more-button" aria-label="More options">···</button>
      </div>
    </article>
  );
}
