
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

export default function FilterGroup({
  filter,
  selected = [],
  onChange,
}) {
  const { t } = useTranslation()

  const [expanded, setExpanded] = useState(
    filter?.defaultExpanded ?? true
  )
  const [showAll, setShowAll] = useState(false)

  const options = filter?.options || []
  const visibleCount = filter?.visibleCount ?? 6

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

  // SOYUTMA GÜCÜ - RANGE FILTER
  if (filter?.type === 'range') {
    const rangeValue =
      selected && !Array.isArray(selected)
        ? selected
        : {}

    const updateRange = (field, value) => {
      onChange?.(filter.key, {
        min: rangeValue.min ?? '',
        max: rangeValue.max ?? '',
        unit: rangeValue.unit || 'kW',
        [field]: value,
      })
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
          <div className="filter-group-options filter-range-options">
            <div className="filter-range-fields">
              <label className="filter-range-field">
                <span>
                  {t('filterGroup.minimum', {
                    defaultValue: 'Minimum',
                  })}
                </span>

                <input
                  type="number"
                  min="0"
                  value={rangeValue.min ?? ''}
                  onChange={(event) =>
                    updateRange('min', event.target.value)
                  }
                  placeholder="0"
                />
              </label>

              <label className="filter-range-field">
                <span>
                  {t('filterGroup.maximum', {
                    defaultValue: 'Maksimum',
                  })}
                </span>

                <input
                  type="number"
                  min="0"
                  value={rangeValue.max ?? ''}
                  onChange={(event) =>
                    updateRange('max', event.target.value)
                  }
                  placeholder="100"
                />
              </label>
            </div>

            <label className="filter-range-unit">
              <span>
                {t('filterGroup.unit', {
                  defaultValue: 'Vahid',
                })}
              </span>

              <select
                value={rangeValue.unit || 'kW'}
                onChange={(event) =>
                  updateRange('unit', event.target.value)
                }
              >
                {(filter.units || ['kW', 'BTU/h', 'TR']).map(
                  (unit) => (
                    <option key={unit} value={unit}>
                      {unit}
                    </option>
                  )
                )}
              </select>
            </label>
          </div>
        )}
      </section>
    )
  }

  if (!options.length) return null

  const visibleOptions = showAll
    ? options
    : options.slice(0, visibleCount)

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

            const checked = Array.isArray(selected)
              ? selected.includes(value)
              : false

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

          {options.length > visibleCount && (
            <button
              type="button"
              className="filter-show-more"
              onClick={() => setShowAll((prev) => !prev)}
            >
              {showAll
                ? t('filterGroup.showLess')
                : t('filterGroup.showMore', {
                    count: options.length - visibleCount,
                  })}
            </button>
          )}
        </div>
      )}
    </section>
  )
}
