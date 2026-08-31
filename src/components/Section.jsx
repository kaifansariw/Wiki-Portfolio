import React from "react";

export default function Section({ id, title, children }) {
  return (
    <section id={id} className="wiki-section">
      <h2>{title}</h2>
      {children}
    </section>
  );
}
