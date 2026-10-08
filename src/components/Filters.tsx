import { Search } from 'lucide-react';
import { internships } from '../data/seed';

export type SortKey = 'match' | 'deadline' | 'stipend';

export interface FilterState {
  query: string;
  category: string; // 'all' or category slug
  mode: string; // 'all' | 'remote' | 'hybrid' | 'onsite'
  location: string; // 'all' or location
  minStipend: number; // 0 = any
  sort: SortKey;
}

export const EMPTY_FILTERS: FilterState = {
  query: '',
  category: 'all',
  mode: 'all',
  location: 'all',
  minStipend: 0,
  sort: 'match',
};

export const CATEGORY_LABELS: Record<string, string> = {
  software: 'Software Engineering',
  frontend: 'Frontend',
  backend: 'Backend',
  data: 'Data Analytics',
  'ai-ml': 'AI/ML',
  cybersecurity: 'Cybersecurity',
  devops: 'Cloud/DevOps',
  product: 'Product',
  design: 'UI/UX',
};

const CATEGORIES = [...new Set(internships.map((job) => job.category))];
const LOCATIONS = [...new Set(internships.map((job) => job.location))];

const STIPEND_OPTIONS = [
  { value: 0, label: 'Any stipend' },
  { value: 20000, label: '₹20k and above' },
  { value: 30000, label: '₹30k and above' },
  { value: 40000, label: '₹40k and above' },
  { value: 50000, label: '₹50k and above' },
];

interface FiltersProps {
  value: FilterState;
  onChange: (next: FilterState) => void;
  onClear: () => void;
  idPrefix: string;
}

const selectClass =
  'min-h-[44px] w-full border border-ink/20 bg-paper px-2 font-body text-[15px]';

// Controlled filter form — state lives in Discover; this renders inputs only.
export default function Filters({ value, onChange, onClear, idPrefix }: FiltersProps) {
  const isActive =
    value.query.trim() !== '' ||
    value.category !== 'all' ||
    value.mode !== 'all' ||
    value.location !== 'all' ||
    value.minStipend !== 0 ||
    value.sort !== 'match';

  return (
    <form
      className="space-y-4"
      role="search"
      aria-label="Filter internships"
      onSubmit={(e) => e.preventDefault()}
    >
      <div>
        <label htmlFor={`${idPrefix}-search`} className="mb-1 block font-mono text-xs text-ink/60">
          Search
        </label>
        <div className="flex items-center gap-2 border border-ink/20 bg-paper px-3 focus-within:border-signal">
          <Search size={16} aria-hidden="true" className="shrink-0 text-ink/50" />
          <input
            id={`${idPrefix}-search`}
            name="search"
            type="search"
            placeholder="Role, company, or skill"
            value={value.query}
            onChange={(e) => onChange({ ...value, query: e.target.value })}
            className="min-h-[44px] w-full bg-transparent font-body text-[15px] outline-none placeholder:text-ink/40"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-1">
        <div>
          <label htmlFor={`${idPrefix}-category`} className="mb-1 block font-mono text-xs text-ink/60">
            Category
          </label>
          <select
            id={`${idPrefix}-category`}
            value={value.category}
            onChange={(e) => onChange({ ...value, category: e.target.value })}
            className={selectClass}
          >
            <option value="all">All categories</option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {CATEGORY_LABELS[cat] ?? cat}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor={`${idPrefix}-mode`} className="mb-1 block font-mono text-xs text-ink/60">
            Work mode
          </label>
          <select
            id={`${idPrefix}-mode`}
            value={value.mode}
            onChange={(e) => onChange({ ...value, mode: e.target.value })}
            className={selectClass}
          >
            <option value="all">Any mode</option>
            <option value="remote">Remote</option>
            <option value="hybrid">Hybrid</option>
            <option value="onsite">Onsite</option>
          </select>
        </div>
        <div>
          <label htmlFor={`${idPrefix}-location`} className="mb-1 block font-mono text-xs text-ink/60">
            Location
          </label>
          <select
            id={`${idPrefix}-location`}
            value={value.location}
            onChange={(e) => onChange({ ...value, location: e.target.value })}
            className={selectClass}
          >
            <option value="all">All locations</option>
            {LOCATIONS.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor={`${idPrefix}-stipend`} className="mb-1 block font-mono text-xs text-ink/60">
            Stipend
          </label>
          <select
            id={`${idPrefix}-stipend`}
            value={value.minStipend}
            onChange={(e) => onChange({ ...value, minStipend: Number(e.target.value) })}
            className={selectClass}
          >
            {STIPEND_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor={`${idPrefix}-sort`} className="mb-1 block font-mono text-xs text-ink/60">
          Sort by
        </label>
        <select
          id={`${idPrefix}-sort`}
          value={value.sort}
          onChange={(e) => onChange({ ...value, sort: e.target.value as SortKey })}
          className={selectClass}
        >
          <option value="match">Best match</option>
          <option value="deadline">Deadline</option>
          <option value="stipend">Highest stipend</option>
        </select>
      </div>

      <button
        type="button"
        onClick={onClear}
        disabled={!isActive}
        className="inline-flex min-h-[44px] items-center font-body text-[15px] font-medium text-signal hover:underline disabled:cursor-not-allowed disabled:text-ink/35 disabled:no-underline"
      >
        Clear filters
      </button>
    </form>
  );
}
