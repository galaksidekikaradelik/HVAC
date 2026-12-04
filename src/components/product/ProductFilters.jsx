
import FilterGroup from "./FilterGroup";
import { CATEGORY_FILTER_CONFIG } from "./CategoryFilterConfig";
import "../../style/components/product-filters.css";

export default function ProductFilters({
  category,
  filters = {},
  onFilterChange,
  onClearFilters,
}) {
  const config = CATEGORY_FILTER_CONFIG[category] || [];

  const activeCount = Object.values(filters).reduce(
    (total, values) => total + (values?.length || 0),
    0
  );

  return (
    <aside className="product-filters">
      <div className="product-filters-header">
        <h3>Filtrlər</h3>

        {activeCount > 0 && (
          <button
            type="button"
            className="filters-clear"
            onClick={onClearFilters}
          >
            Təmizlə ({activeCount})
          </button>
        )}
      </div>

      {config.length === 0 ? (
        <p className="filters-empty">
          Bu kateqoriya üçün filterlər hazırlanır.
        </p>
      ) : (
        config.map((filter) => (
          <FilterGroup
            key={filter.key}
            filter={filter}
            selected={filters[filter.key] || []}
            onChange={onFilterChange}
          />
        ))
      )}
    </aside>
  );
}
