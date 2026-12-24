
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

export default function FilterGroup({
  filter,
  selected = [],
  onChange,
}) {
  const { t } = useTranslation()

  const [expanded, setExpanded] = useState(true)
  const [showAll, setShowAll] = useState(false)

  const options = filter?.options || []

  if (!options.length) return null

  const visibleOptions = showAll
    ? options
    : options.slice(0, 6)

  // Filtr qrupu və seçimlər üçün tərcümə açarları.
  const translationPrefix = `filters.${filter.key}`

  const translatedLabel = t(
    `${translationPrefix}.label`,
    { defaultValue: filter.label }
  )

  const getOptionLabel = (value) => {
    return t(
      `${translationPrefix}.options.${value}`,
      { defaultValue: value }
    )
  }

  return (
    <section className="filter-group">
      <button
        type="button"
        className="filter-group-header"
        onClick={() => setExpanded((prev) => !prev)}
        aria-expanded={expanded}
      >
        <span>{translatedLabel}</span>

        <span
          className={`filter-arrow ${expanded ? 'open' : ''}`}
          aria-hidden="true"
        >
          ⌄
        </span>
      </button>

      {expanded && (
        <div className="filter-group-options">
          {visibleOptions.map((option) => {
            const value =
              typeof option === 'string'
                ? option
                : option.value

            const originalLabel =
              typeof option === 'string'
                ? option
                : option.label

            const label = getOptionLabel(originalLabel)

            const checked = selected.includes(value)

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
            )
          })}

          {options.length > 6 && (
            <button
              type="button"
              className="filter-show-more"
              onClick={() => setShowAll((prev) => !prev)}
            >
              {showAll
                ? t('filterGroup.showLess')
                : t('filterGroup.showMore', {
                    count: options.length - 6,
                  })}
            </button>
          )}
        </div>
      )}
    </section>
  )
}
