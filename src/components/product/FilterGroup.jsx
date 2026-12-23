import { useState } from "react";

export default function FilterGroup({
  filter,
  selected = [],
  onChange,
}) {
  const [expanded, setExpanded] = useState(true);
  const [showAll, setShowAll] = useState(false);

  const options = filter?.options || [];

  if (!options.length) return null;

  const visibleOptions = showAll
    ? options
    : options.slice(0, 6);

  return (
    <section className="filter-group">
      <button
        type="button"
        className="filter-group-header"
        onClick={() => setExpanded((prev) => !prev)}
        aria-expanded={expanded}
      >
        <span>{filter.label}</span>

        <span
          className={`filter-arrow ${expanded ? "open" : ""}`}
          aria-hidden="true"
        >
          ⌄
        </span>
      </button>

      {expanded && (
        <div className="filter-group-options">
          {visibleOptions.map((option) => {
            const value =
              typeof option === "string"
                ? option
                : option.value;

            const label =
              typeof option === "string"
                ? option
                : option.label;

            const checked = selected.includes(value);

            return (
              <label
                key={value}
                className="filter-option"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => onChange?.(filter.key, value)}
                />

                <span className="filter-checkbox" />

                <span className="filter-option-label">
                  {label}
                </span>
              </label>
            );
          })}

          {options.length > 6 && (
            <button
              type="button"
              className="filter-show-more"
              onClick={() => setShowAll((prev) => !prev)}
            >
              {showAll
                ? "Daha az göstər"
                : `Daha çox göstər (+${options.length - 6})`}
            </button>
          )}
        </div>
      )}
    </section>
  );
}
