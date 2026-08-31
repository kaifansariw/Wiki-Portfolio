import React from "react";
import { sectionOrder } from "../data/profile";

export default function ContentsRail({ showContents, onToggleContents, copy }) {
  return (
    <>
      <aside className={`contents-rail ${showContents ? "" : "is-hidden"}`}>
        <div className="rail-heading">
          <strong>{copy.contents}</strong>
          <button
            type="button"
            onClick={() => onToggleContents(false)}
            aria-label="Hide table of contents"
          >
            {copy.hide}
          </button>
        </div>

        <nav aria-label={copy.contents}>
          <a className="current" href="#overview">
            (Top)
          </a>
          {sectionOrder.slice(1).map((section) => (
            <a key={section.id} href={`#${section.id}`}>
              {section.label}
            </a>
          ))}
        </nav>
      </aside>

      {!showContents && (
        <button
          type="button"
          className="show-panel contents-show"
          onClick={() => onToggleContents(true)}
          aria-label="Show table of contents"
        >
          {copy.contents}
        </button>
      )}
    </>
  );
}
