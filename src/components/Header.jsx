import React from "react";
import { profile } from "../data/profile";

export default function Header({ query, onQueryChange, onSearchSubmit, copy }) {
  return (
    <header className="wiki-header">

      <a
        className="wordmark"
        href="#top"
        aria-label="Mohamed Kaif Ansari - Full Stack developer"
      >
        <div className="wordmark__title-row">
          <span className="wordmark__title">
            <span className="wordmark__initial">M</span>
            <span className="wordmark__sc">ohamed</span>{" "}
            <span className="wordmark__initial">K</span>
            <span className="wordmark__sc">aif</span>{" "}
            <span className="wordmark__initial">A</span>
            <span className="wordmark__sc">nsari</span>
          </span>

          {/* Wikipedia 25 style badge with developer branding */}
          <svg
            className="wordmark__badge"
            viewBox="0 0 24 24"
            width="20"
            height="20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M4 4h5c0-1.66 1.34-3 3-3s3 1.34 3 3h5c.55 0 1 .45 1 1v5c1.66 0 3 1.34 3 3s-1.34 3-3 3v5c0 .55-.45 1-1 1h-5c0-1.66-1.34-3-3-3s-3 1.34-3 3H4c-.55 0-1-.45-1-1v-5c1.66 0 3-1.34 3-3s-1.34-3-3-3V5c0-.55.45-1 1-1z"
              fill="#3366cc"
            />
            <text
              x="13.5"
              y="14"
              textAnchor="middle"
              dominantBaseline="central"
              fill="#ffffff"
              fontSize="7.5"
              fontFamily="Georgia, 'Times New Roman', serif"
              fontWeight="bold"
              fontStyle="italic"
            >
              &lt;/&gt;
            </text>
          </svg>
        </div>
        <span className="wordmark__tagline">Full Stack developer</span>
      </a>

      <form className="search" onSubmit={onSearchSubmit}>
        <span className="search__icon" aria-hidden="true" />
        <input
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          aria-label={copy.search}
          placeholder={copy.search}
        />
        <button type="submit">Search</button>
      </form>

      <nav className="account-nav" aria-label="Personal tools">
        <a href={profile.resume} target="_blank" rel="noreferrer">
          Resume
        </a>
        <a href={profile.github} target="_blank" rel="noreferrer">
          GitHub
        </a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer">
          LinkedIn
        </a>
      </nav>
    </header>
  );
}
