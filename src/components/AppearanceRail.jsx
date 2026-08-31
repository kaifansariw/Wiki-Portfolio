import React from "react";

function AppearanceOption({ title, options, selected, onChange }) {
  return (
    <section className="appearance-option">
      <h3>{title}</h3>
      {options.map((option) => (
        <button
          key={option}
          type="button"
          className="appearance-choice"
          onClick={() => onChange(option)}
          aria-pressed={option === selected}
        >
          <span className={option === selected ? "radio selected" : "radio"} />
          {option}
        </button>
      ))}
    </section>
  );
}

export default function AppearanceRail({
  showAppearance,
  onToggleAppearance,
  textSize,
  onTextSizeChange,
  pageWidth,
  onPageWidthChange,
  color,
  onColorChange,
  copy,
}) {
  return (
    <>
      <aside className={`appearance-rail ${showAppearance ? "" : "is-hidden"}`}>
        <div className="rail-heading">
          <strong>{copy.appearance}</strong>
          <button
            type="button"
            onClick={() => onToggleAppearance(false)}
            aria-label="Hide appearance settings"
          >
            {copy.hide}
          </button>
        </div>

        <AppearanceOption
          title={copy.text}
          options={["Small", "Standard", "Large"]}
          selected={textSize}
          onChange={onTextSizeChange}
        />

        <AppearanceOption
          title={copy.width}
          options={["Standard", "Wide"]}
          selected={pageWidth}
          onChange={onPageWidthChange}
        />

        <AppearanceOption
          title={copy.color}
          options={["Automatic", "Light", "Dark"]}
          selected={color}
          onChange={onColorChange}
        />
      </aside>

      {!showAppearance && (
        <button
          type="button"
          className="show-panel appearance-show"
          onClick={() => onToggleAppearance(true)}
          aria-label="Show appearance settings"
        >
          {copy.appearance}
        </button>
      )}
    </>
  );
}
