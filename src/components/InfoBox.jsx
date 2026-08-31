import React from "react";
import { profile } from "../data/profile";

export default function InfoBox() {
  return (
    <aside className="profile-infobox">
      <h2>{profile.name}</h2>

      <div className="portrait-wrap">
        <img
          className="portrait-img"
          src="/profile.jpg"
          alt={profile.name}
          loading="eager"
        />
      </div>

      <p className="portrait-caption">Full-stack developer</p>

      <dl>
        {profile.quickFacts.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
        <div>
          <dt>Website</dt>
          <dd>
            <a href={profile.github} target="_blank" rel="noreferrer">
              github.com/kaifansariw
            </a>
          </dd>
        </div>
      </dl>
    </aside>
  );
}
