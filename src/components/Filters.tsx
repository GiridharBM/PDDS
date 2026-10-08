import { Search } from 'lucide-react';

// P0 structural filters — search/filter logic lands in P2.
export default function Filters() {
  return (
    <form
      className="space-y-4"
      role="search"
      aria-label="Filter internships"
      onSubmit={(e) => e.preventDefault()}
    >
      <div>
        <label htmlFor="p0-search" className="mb-1 block font-mono text-xs text-ink/60">
          Search
        </label>
        <div className="flex items-center gap-2 border border-ink/20 bg-paper px-3 focus-within:border-signal">
          <Search size={16} aria-hidden="true" className="text-ink/50" />
          <input
            id="p0-search"
            name="search"
            type="search"
            placeholder="Role, company, or skill"
            defaultValue=""
            className="min-h-[44px] w-full bg-transparent font-body text-[15px] outline-none placeholder:text-ink/40"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-1">
        <div>
          <label htmlFor="p0-category" className="mb-1 block font-mono text-xs text-ink/60">
            Category
          </label>
          <select
            id="p0-category"
            name="category"
            defaultValue="all"
            className="min-h-[44px] w-full border border-ink/20 bg-paper px-2 font-body text-[15px]"
          >
            <option value="all">All categories</option>
            <option value="frontend">Frontend</option>
            <option value="backend">Backend</option>
            <option value="data">Data</option>
          </select>
        </div>
        <div>
          <label htmlFor="p0-mode" className="mb-1 block font-mono text-xs text-ink/60">
            Work mode
          </label>
          <select
            id="p0-mode"
            name="mode"
            defaultValue="all"
            className="min-h-[44px] w-full border border-ink/20 bg-paper px-2 font-body text-[15px]"
          >
            <option value="all">Any mode</option>
            <option value="remote">Remote</option>
            <option value="hybrid">Hybrid</option>
            <option value="onsite">Onsite</option>
          </select>
        </div>
      </div>

      <p className="font-mono text-xs text-ink/50">Filtering activates in the next phase.</p>
    </form>
  );
}
