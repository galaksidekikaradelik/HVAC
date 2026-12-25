
import { useTranslation } from 'react-i18next'
import FilterGroup from './FilterGroup'
import { CATEGORY_FILTER_CONFIG } from './CategoryFilterConfig'
import { getDynamicFilterGroups } from './DynamicFilters'
import '../../style/components/product-filters.css'

export default function ProductFilters({
  category,
  groups = [],
  filters = {},
  onFilterChange,
  onClearFilters,
  dynamicGroups = [],
}) {
  const { t } = useTranslation()

  const config = CATEGORY_FILTER_CONFIG[category] || []

  const activeGroups = config.length > 0 ? config : groups

  const selectedTypes = filters.productType || []

  const generatedDynamicGroups =
    category === 'elektron-kartlar-elektrik-hisseleri'
      ? getDynamicFilterGroups(selectedTypes)
      : []

  const isDCSelected = (filters.currentType || []).includes('DC')

  const visibleGroups = activeGroups.filter((filter) => {
    if (
      isDCSelected &&
      ['phase', 'frequency'].includes(filter.key)
    ) {
      return false
    }

    return true
  })

  const combinedGroups = [
    ...visibleGroups,
    ...generatedDynamicGroups,
    ...dynamicGroups,
  ]

  const uniqueGroups = Array.from(
    new Map(
      combinedGroups.map((group) => [group.key, group])
    ).values()
  )

  const activeCount = Object.values(filters).reduce(
    (total, values) => {
      if (Array.isArray(values)) {
        return total + values.length
      }

      if (values && typeof values === 'object') {
        const hasRange =
          values.min !== '' ||
          values.max !== ''

        return total + (hasRange ? 1 : 0)
      }

      return total
    },
    0
  )

  return (
    <aside className="product-filters">
      <div className="product-filters-header">
        <h3>{t('productFilters.title')}</h3>

        {activeCount > 0 && (
          <button
            type="button"
            className="filters-clear"
            onClick={onClearFilters}
          >
            {t('productFilters.clear', {
              count: activeCount,
            })}
          </button>
        )}
      </div>

      {uniqueGroups.map((filter) => (
        <FilterGroup
          key={filter.key}
          filter={filter}
          selected={filters[filter.key] || []}
          onChange={onFilterChange}
        />
      ))}

      {uniqueGroups.length === 0 && (
        <p className="filters-empty">
          {t('productFilters.empty')}
        </p>
      )}
    </aside>
  )
}
