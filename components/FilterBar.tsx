'use client';

import { useRef, useState } from 'react';
import { Search, X, SlidersHorizontal } from 'lucide-react';
import { cn } from '@/lib/utils';
import { categoryLabels } from '@/lib/brand';
import type { FilterState } from '@/lib/filter';
import type { Category } from '@/content/schema';

const CATEGORIES: Category[] = [
  'couple-freestyle',
  'bride-solo',
  'groom-solo',
  'couple-wedding',
  'family-group',
  'bridal-party',
  'hindu-traditions',
  'muslim-traditions',
  'sikh-traditions',
  'christian-traditions',
  'composition',
  'shy-icebreakers',
];

const DIFFICULTIES = [1, 2, 3] as const;
const LOCATIONS = [
  { value: 'in', label: 'Indoor' },
  { value: 'out', label: 'Outdoor' },
  { value: 'either', label: 'Either' },
] as const;

interface FilterBarProps {
  filter: FilterState;
  onFilterChange: (update: Partial<FilterState>) => void;
  onClearFilters: () => void;
  isActive: boolean;
  totalVisible: number;
  totalAll: number;
}

export function FilterBar({
  filter,
  onFilterChange,
  onClearFilters,
  isActive,
  totalVisible,
  totalAll,
}: FilterBarProps) {
  const [searchExpanded, setSearchExpanded] = useState(false);
  const [showAllFilters, setShowAllFilters] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSearchIconClick = () => {
    setSearchExpanded(true);
    setTimeout(() => inputRef.current?.focus(), 50);
  };

  return (
    <div
      className={cn(
        'sticky top-0 z-40 bg-white/95 backdrop-blur-sm',
        'border-b border-[#E5E5E5]',
      )}
    >
      {/* Top row: brand + search + filter toggle */}
      <div className="flex items-center gap-3 px-4 py-3 max-w-xl mx-auto w-full">
        {/* Search */}
        <div className="flex-1 relative">
          {searchExpanded || filter.search ? (
            <div className="flex items-center gap-2 bg-[#F5F5F5] rounded-lg px-3 py-1.5 border border-[#E5E5E5]">
              <Search size={13} className="text-[#999] shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={filter.search}
                onChange={(e) => onFilterChange({ search: e.target.value })}
                placeholder="Search prompts…"
                className="flex-1 bg-transparent text-sm text-black placeholder-[#999] outline-none min-w-0"
                onBlur={() => !filter.search && setSearchExpanded(false)}
              />
              {filter.search && (
                <button
                  onClick={() => onFilterChange({ search: '' })}
                  className="text-[#999] hover:text-black transition-colors"
                >
                  <X size={13} />
                </button>
              )}
            </div>
          ) : (
            <button
              onClick={handleSearchIconClick}
              className="flex items-center gap-2 text-[#666] hover:text-black transition-colors"
            >
              <Search size={17} />
              <span className="text-sm hidden sm:inline">Search</span>
            </button>
          )}
        </div>

        {/* Filter toggle */}
        <button
          onClick={() => setShowAllFilters((v) => !v)}
          className={cn(
            'flex items-center gap-1.5 text-sm font-medium px-3 py-1.5 rounded-lg border transition-colors duration-150',
            showAllFilters || isActive
              ? 'bg-black text-white border-black'
              : 'bg-white text-[#666] border-[#E5E5E5] hover:border-black hover:text-black'
          )}
        >
          <SlidersHorizontal size={13} />
          <span className="hidden sm:inline">Filter</span>
          {isActive && !showAllFilters && (
            <span className="w-1.5 h-1.5 rounded-full bg-white" />
          )}
        </button>
      </div>

      {/* Expandable filter panel */}
      {showAllFilters && (
        <div className="px-4 pb-4 space-y-3 border-t border-[#E5E5E5] max-w-xl mx-auto w-full">
          {/* Category chips */}
          <div>
            <p className="section-label mb-2 pt-3">Category</p>
            <div className="flex flex-wrap gap-1.5">
              <Chip
                label="All"
                active={filter.category === null}
                onClick={() => onFilterChange({ category: null })}
              />
              {CATEGORIES.map((cat) => (
                <Chip
                  key={cat}
                  label={categoryLabels[cat]}
                  active={filter.category === cat}
                  onClick={() => onFilterChange({ category: filter.category === cat ? null : cat })}
                />
              ))}
            </div>
          </div>

          {/* Difficulty + shy + location */}
          <div className="flex flex-wrap gap-x-6 gap-y-3">
            <div>
              <p className="section-label mb-2">Difficulty</p>
              <div className="flex gap-1.5">
                <Chip
                  label="All"
                  active={filter.difficulty === null}
                  onClick={() => onFilterChange({ difficulty: null })}
                />
                {DIFFICULTIES.map((d) => (
                  <Chip
                    key={d}
                    label={'●'.repeat(d) + '○'.repeat(3 - d)}
                    active={filter.difficulty === d}
                    onClick={() => onFilterChange({ difficulty: filter.difficulty === d ? null : d })}
                  />
                ))}
              </div>
            </div>

            <div>
              <p className="section-label mb-2">Location</p>
              <div className="flex gap-1.5">
                <Chip
                  label="All"
                  active={filter.indoorOutdoor === null}
                  onClick={() => onFilterChange({ indoorOutdoor: null })}
                />
                {LOCATIONS.map(({ value, label }) => (
                  <Chip
                    key={value}
                    label={label}
                    active={filter.indoorOutdoor === value}
                    onClick={() => onFilterChange({ indoorOutdoor: filter.indoorOutdoor === value ? null : value })}
                  />
                ))}
              </div>
            </div>

            <div>
              <p className="section-label mb-2">Shy-Friendly</p>
              <div className="flex gap-1.5">
                <Chip
                  label="All"
                  active={!filter.shyOnly}
                  onClick={() => onFilterChange({ shyOnly: false })}
                />
                <Chip
                  label="🤍 Only"
                  active={filter.shyOnly}
                  onClick={() => onFilterChange({ shyOnly: !filter.shyOnly })}
                />
              </div>
            </div>
          </div>

          {/* Clear + count */}
          <div className="flex items-center justify-between pt-0.5">
            <p className="text-xs text-[#999]">
              {totalVisible} of {totalAll} prompts
            </p>
            {isActive && (
              <button
                onClick={onClearFilters}
                className="text-xs text-black hover:underline font-medium"
              >
                Clear all
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function Chip({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'tag-pill px-2.5 py-1 rounded-md border transition-colors duration-150',
        active
          ? 'bg-black text-white border-black'
          : 'bg-white text-[#666] border-[#E5E5E5] hover:border-black hover:text-black'
      )}
    >
      {label}
    </button>
  );
}
