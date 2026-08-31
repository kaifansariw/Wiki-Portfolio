import React from "react";

function getExcerpt(text, query) {
  const location = text.toLowerCase().indexOf(query.trim().toLowerCase());
  if (location < 0) {
    return text.slice(0, 150);
  }

  const prefix = location > 45 ? "..." : "";
  const start = Math.max(0, location - 45);
  const snippet = text.slice(start, location + 145);
  const suffix = location + 145 < text.length ? "..." : "";

  return `${prefix}${snippet}${suffix}`;
}

export default function SearchResults({ searchResults, query, copy }) {
  if (searchResults === null) return null;

  return (
    <section id="search-results" className="search-results">
      <h2>{copy.results}</h2>
      {searchResults.length === 0 ? (
        <p>{copy.noResults}</p>
      ) : (
        <ol>
          {searchResults.map((result, index) => (
            <li key={`${result.id}-${result.title}-${index}`}>
              <a href={`#${result.id}`}>{result.title}</a>
              <p>{getExcerpt(result.text, query)}</p>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
