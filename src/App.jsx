import { useState, useMemo } from "react";
import { profile } from "./data/profile";
import { labels } from "./data/translations";
import Header from "./components/Header";
import ContentsRail from "./components/ContentsRail";
import AppearanceRail from "./components/AppearanceRail";
import InfoBox from "./components/InfoBox";
import Section from "./components/Section";
import SearchResults from "./components/SearchResults";
import "./styles.css";

export default function App() {
  // Theme & Language Settings
  const [language, setLanguage] = useState("English");
  const [showLanguages, setShowLanguages] = useState(false);
  const [textSize, setTextSize] = useState("Standard");
  const [pageWidth, setPageWidth] = useState("Standard");
  const [color, setColor] = useState("Light");

  // Sidebar Visibility
  const [showContents, setShowContents] = useState(true);
  const [showAppearance, setShowAppearance] = useState(true);

  // Search State
  const [query, setQuery] = useState("");
  const [searchResults, setSearchResults] = useState(null);

  // Active translation dictionary
  const copy = labels[language] || labels.English;

  // Resolve dynamic dark mode if "Automatic" is selected
  const isSystemDark =
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-color-scheme: dark)").matches;
  const actualColor =
    color === "Automatic" ? (isSystemDark ? "Dark" : "Light") : color;

  // Index search corpus
  const searchEntries = useMemo(() => {
    return [
      {
        id: "overview",
        title: profile.name,
        text: [...profile.lead, profile.title, profile.location].join(" "),
      },
      ...profile.education.map((item) => ({
        id: "education",
        title: item.institution,
        text: `${item.detail} ${item.place} ${item.timeline} ${item.note}`,
      })),
      ...profile.experience.map((item) => ({
        id: "experience",
        title: item.organization,
        text: `${item.role} ${item.timeline} ${item.mode} ${item.points.join(" ")}`,
      })),
      ...profile.projects.map((item) => ({
        id: "projects",
        title: item.name,
        text: `${item.stack} ${item.points.join(" ")}`,
      })),
      ...profile.skills.map((item) => ({
        id: "skills",
        title: item.label,
        text: item.values.join(" "),
      })),
      ...profile.responsibilities.map((item) => ({
        id: "responsibility",
        title: item.title,
        text: item.detail,
      })),
      ...profile.achievements.map((item) => ({
        id: "achievements",
        title: "Achievement",
        text: item,
      })),
    ];
  }, []);

  // Search submission handler
  function handleSearchSubmit(event) {
    event.preventDefault();
    const term = query.trim().toLowerCase();
    if (!term) {
      setSearchResults([]);
      return;
    }

    const matches = searchEntries.filter((entry) =>
      `${entry.title} ${entry.text}`.toLowerCase().includes(term)
    );
    setSearchResults(matches);

    document
      .getElementById("search-results")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  // Dynamic layout classes
  const shellClasses = [
    "wiki-shell",
    `text-${textSize.toLowerCase()}`,
    `width-${pageWidth.toLowerCase()}`,
    `theme-${actualColor.toLowerCase()}`,
  ].join(" ");

  const layoutClasses = [
    "wiki-layout",
    `contents-${showContents ? "shown" : "hidden"}`,
    `appearance-${showAppearance ? "shown" : "hidden"}`,
  ].join(" ");

  return (
    <div className={shellClasses}>
      {/* Top Header */}
      <Header
        query={query}
        onQueryChange={setQuery}
        onSearchSubmit={handleSearchSubmit}
        copy={copy}
      />

      {/* Main Multi-Column Grid */}
      <div className={layoutClasses} id="top">
        {/* Left Sidebar: Table of Contents */}
        <ContentsRail
          showContents={showContents}
          onToggleContents={setShowContents}
          copy={copy}
        />

        {/* Central Article Container */}
        <main className="article">
          {/* Article Title & Language Selector */}
          <div className="article-title-row">
            <h1>{profile.name}</h1>

            <div className="language-wrap">
              <button
                type="button"
                className="language-button"
                onClick={() => setShowLanguages((shown) => !shown)}
                aria-expanded={showLanguages}
              >
                {copy.language}: {language} <b>⌄</b>
              </button>

              {showLanguages && (
                <div className="language-menu">
                  {Object.keys(labels).map((item) => (
                    <button
                      key={item}
                      type="button"
                      className={item === language ? "selected" : ""}
                      onClick={() => {
                        setLanguage(item);
                        setShowLanguages(false);
                      }}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Article Action Tabs */}
          <div className="article-tabs">
            <div />
            <div>
              <a className="active" href="#overview">
                Read
              </a>
              <a href={profile.resume} target="_blank" rel="noreferrer">
                View resume
              </a>
              <a href="#links">View history</a>
              <button
                type="button"
                className="more-button"
                aria-label="More options"
              >
                ⋮
              </button>
            </div>
          </div>

          <p className="from-wikipedia">{copy.from}</p>

          {/* Search Results (if search active) */}
          <SearchResults
            searchResults={searchResults}
            query={query}
            copy={copy}
          />

          {/* Lead Section / Biography Overview */}
          <section id="overview" className="lead-section">
            <InfoBox />
            {profile.lead.map((paragraph, index) => (
              <p key={paragraph}>
                {index === 0 ? (
                  <>
                    <b>{profile.name}</b>{" "}
                    {paragraph.replace(`${profile.name} `, "")}
                  </>
                ) : (
                  paragraph
                )}
              </p>
            ))}
            <p>
              His work includes <a href="#projects">GameHub</a>,{" "}
              <a href="#projects">ChatSpark</a>, and{" "}
              <a href="#projects">Toge.io</a>, with a focus on responsive
              interfaces, real-time collaboration, and developer-friendly
              systems.
            </p>
          </section>

          {/* Education */}
          <Section id="education" title={copy.education}>
            <div className="wiki-table-wrap">
              <table className="wiki-table">
                <thead>
                  <tr>
                    <th>Institution</th>
                    <th>Qualification</th>
                    <th>Years</th>
                    <th>Result</th>
                  </tr>
                </thead>
                <tbody>
                  {profile.education.map((item) => (
                    <tr key={item.institution}>
                      <th>{item.institution}</th>
                      <td>
                        {item.detail}
                        <br />
                        <small>{item.place}</small>
                      </td>
                      <td>{item.timeline}</td>
                      <td>{item.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>

          {/* Experience */}
          <Section id="experience" title={copy.career}>
            {profile.experience.map((item) => (
              <article key={item.organization} className="wiki-entry">
                <h3>{item.organization}</h3>
                <p className="entry-meta">
                  {item.role} · {item.timeline} · {item.mode}
                </p>
                <ul>
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </Section>

          {/* Projects */}
          <Section id="projects" title={copy.projects}>
            {profile.projects.map((project) => (
              <article key={project.name} className="wiki-entry">
                <h3>
                  <a href={project.live} target="_blank" rel="noreferrer">
                    {project.name}
                  </a>
                </h3>
                <p className="entry-meta">
                  {project.stack} ·{" "}
                  <a href={project.github} target="_blank" rel="noreferrer">
                    source code
                  </a>
                </p>
                <ul>
                  {project.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </Section>

          {/* Skills */}
          <Section id="skills" title={copy.skills}>
            <dl className="skills-list">
              {profile.skills.map((group) => (
                <div key={group.label}>
                  <dt>{group.label}</dt>
                  <dd>{group.values.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </Section>

          {/* Responsibilities */}
          <Section id="responsibility" title={copy.responsibility}>
            {profile.responsibilities.map((item) => (
              <p key={item.title}>
                <b>{item.title}.</b> {item.detail}
              </p>
            ))}
          </Section>

          {/* Achievements */}
          <Section id="achievements" title={copy.achievements}>
            <ul>
              {profile.achievements.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Section>

          {/* External Links */}
          <Section id="links" title={copy.links}>
            <ul className="external-links">
              {profile.externalLinks.map(([label, href]) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noreferrer">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </Section>
        </main>

        {/* Right Sidebar: Appearance Controls */}
        <AppearanceRail
          showAppearance={showAppearance}
          onToggleAppearance={setShowAppearance}
          textSize={textSize}
          onTextSizeChange={setTextSize}
          pageWidth={pageWidth}
          onPageWidthChange={setPageWidth}
          color={color}
          onColorChange={setColor}
          copy={copy}
        />
      </div>
    </div>
  );
}
