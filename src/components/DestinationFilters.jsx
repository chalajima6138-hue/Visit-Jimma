import { RotateCcw, Search, SlidersHorizontal } from 'lucide-react'
import { DISCOVERY_CATEGORIES } from '../data/destinations'

/**
 * Filter bar for Destinations Discovery: search, City vs Zone scope,
 * category selection, woreda/town selector, and sorting.
 */
function DestinationFilters({
  searchQuery,
  onSearchChange,
  selectedScope,
  onScopeChange,
  selectedCategory,
  onCategoryChange,
  selectedArea,
  onAreaChange,
  sortBy,
  onSortChange,
  availableAreas,
  totalCount,
  filteredCount,
  onReset,
}) {
  const hasActiveFilter =
    searchQuery.trim() !== '' ||
    selectedScope !== 'All' ||
    selectedCategory !== 'All Destinations' ||
    selectedArea !== 'All' ||
    sortBy !== 'featured'

  return (
    <div className="bg-white border border-border rounded-md p-5 sm:p-6 shadow-xs space-y-5">
      {/* Top Row: Search + Scope + Woreda + Sort */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 items-end">
        <div className="lg:col-span-4">
          <label
            htmlFor="destination-search"
            className="block text-xs font-semibold uppercase tracking-wider text-muted mb-1.5"
          >
            Search Destinations
          </label>
          <div className="relative">
            <Search
              className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="destination-search"
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search palace, waterfall, coffee, woreda..."
              className="w-full pl-10 pr-4 py-2.5 text-sm rounded-sm border border-border bg-cream/60 text-ink placeholder:text-muted/70 focus:bg-white transition-colors"
            />
          </div>
        </div>

        {/* City vs Zone Toggle */}
        <div className="lg:col-span-3">
          <span className="block text-xs font-semibold uppercase tracking-wider text-muted mb-1.5">
            Region Scope
          </span>
          <div className="grid grid-cols-3 rounded-sm border border-border bg-cream/60 p-1 gap-1">
            {['All', 'Jimma City', 'Jimma Zone'].map((scope) => {
              const active = selectedScope === scope
              return (
                <button
                  key={scope}
                  type="button"
                  onClick={() => onScopeChange(scope)}
                  className={`py-1.5 px-2 text-xs font-medium rounded-sm transition-colors cursor-pointer ${
                    active
                      ? 'bg-forest text-white shadow-xs'
                      : 'text-ink/80 hover:text-forest'
                  }`}
                >
                  {scope === 'All' ? 'All Areas' : scope.replace('Jimma ', '')}
                </button>
              )
            })}
          </div>
        </div>

        {/* Woreda / Town Select */}
        <div className="lg:col-span-3">
          <label
            htmlFor="area-filter"
            className="block text-xs font-semibold uppercase tracking-wider text-muted mb-1.5"
          >
            City or Woreda
          </label>
          <select
            id="area-filter"
            value={selectedArea}
            onChange={(e) => onAreaChange(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm rounded-sm border border-border bg-cream/60 text-ink focus:bg-white cursor-pointer"
          >
            <option value="All">All Towns &amp; Woredas</option>
            {availableAreas.map((area) => (
              <option key={area} value={area}>
                {area}
              </option>
            ))}
          </select>
        </div>

        {/* Sort */}
        <div className="lg:col-span-2">
          <label
            htmlFor="sort-destinations"
            className="block text-xs font-semibold uppercase tracking-wider text-muted mb-1.5"
          >
            Sort By
          </label>
          <select
            id="sort-destinations"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm rounded-sm border border-border bg-cream/60 text-ink focus:bg-white cursor-pointer"
          >
            <option value="featured">Recommended</option>
            <option value="name-asc">Name (A–Z)</option>
            <option value="verified-first">Verified First</option>
          </select>
        </div>
      </div>

      {/* Category Chips */}
      <div className="pt-4 border-t border-border/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-coffee mr-1">
            <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Categories:</span>
          </span>
          {DISCOVERY_CATEGORIES.map((category) => {
            const active = selectedCategory === category
            return (
              <button
                key={category}
                type="button"
                onClick={() => onCategoryChange(category)}
                className={`px-3 py-1.5 rounded-sm text-xs font-medium border transition-colors cursor-pointer ${
                  active
                    ? 'bg-forest text-white border-forest'
                    : 'bg-cream/60 text-ink/80 border-border hover:border-gold hover:text-forest'
                }`}
              >
                {category}
              </button>
            )
          })}
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
          <span className="text-xs text-muted">
            Showing <strong className="text-ink">{filteredCount}</strong> of{' '}
            {totalCount}
          </span>
          {hasActiveFilter && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1 text-xs font-semibold text-coffee hover:text-forest transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default DestinationFilters
