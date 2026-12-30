import Chips from './Chips'
import { DISCOVERY_CATEGORIES } from '../data/destinations'

/** Search, place, sort and category controls for the destinations page. */
function DestinationFilters({ filters, onChange, areas }) {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <label htmlFor="destination-search" className="label">Search</label>
          <input
            id="destination-search"
            type="search"
            value={filters.query}
            onChange={(event) => onChange({ query: event.target.value })}
            placeholder="Palace, waterfall, coffee"
            className="field"
          />
        </div>
        <div className="lg:col-span-3">
          <label htmlFor="scope-filter" className="label">Region</label>
          <select id="scope-filter" value={filters.scope} onChange={(event) => onChange({ scope: event.target.value })} className="field">
            <option value="All">City and zone</option>
            <option>Jimma City</option>
            <option>Jimma Zone</option>
          </select>
        </div>
        <div className="lg:col-span-3">
          <label htmlFor="area-filter" className="label">City or woreda</label>
          <select id="area-filter" value={filters.area} onChange={(event) => onChange({ area: event.target.value })} className="field">
            <option value="All">Anywhere</option>
            {areas.map((area) => <option key={area}>{area}</option>)}
          </select>
        </div>
        <div className="lg:col-span-2">
          <label htmlFor="sort-destinations" className="label">Sort by</label>
          <select id="sort-destinations" value={filters.sort} onChange={(event) => onChange({ sort: event.target.value })} className="field">
            <option value="featured">Recommended</option>
            <option value="name-asc">Name</option>
            <option value="verified-first">Verified first</option>
          </select>
        </div>
      </div>
      <Chips
        label="Category"
        options={DISCOVERY_CATEGORIES}
        value={filters.category}
        onChange={(category) => onChange({ category })}
      />
    </div>
  )
}

export default DestinationFilters
