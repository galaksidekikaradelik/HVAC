
import { useState } from "react";

export default function FilterGroup({
  filter,
  selected = [],
  onChange,
}) {
  const [expanded, setExpanded] = useState(true);

  const options = filter.options || [];

  if (!options.length) return null;

  return (
    <section className="filter-group">
      <button
        type="button"
        className="filter-group-header"
        onClick={() => setExpanded(!expanded)}
      >
        <span>{filter.label}</span>
        <span className={`filter-arrow ${expanded ? "open" : ""}`}>
          ⌄
        </span>
      </button>

      {expanded && (
        <div className="filter-group-options">
          {options.map((option) => {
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
                  onChange={() => onChange(filter.key, value)}
                />

                <span className="filter-checkbox" />

                <span className="filter-option-label">
                  {label}
                </span>
              </label>
            );
          })}
        </div>
      )}
    </section>
  );
}
