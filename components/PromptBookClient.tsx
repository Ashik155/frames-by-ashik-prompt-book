'use client';

import { useState, useMemo, useCallback, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import { FilterBar } from './FilterBar';
import { CategorySection } from './CategorySection';
import { ChecklistDrawer } from './ChecklistDrawer';
import { filterPrompts, groupByCategory, defaultFilter, isFilterActive } from '@/lib/filter';
import type { FilterState } from '@/lib/filter';
import type { PromptCard, Category } from '@/content/schema';

const CATEGORY_ORDER: Category[] = [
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

interface PromptBookClientProps {
  prompts: PromptCard[];
}

export function PromptBookClient({ prompts }: PromptBookClientProps) {
  const [filter, setFilter] = useState<FilterState>(defaultFilter);
  const [shotIds, setShotIds] = useState<Set<string>>(new Set());
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleFilterChange = useCallback((update: Partial<FilterState>) => {
    setFilter((prev) => ({ ...prev, ...update }));
  }, []);

  const handleClearFilters = useCallback(() => {
    setFilter(defaultFilter);
  }, []);

  const handleToggleShot = useCallback((id: string) => {
    setShotIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const handleResetSession = useCallback(() => {
    setShotIds(new Set());
  }, []);

  const filtered = useMemo(() => filterPrompts(prompts, filter), [prompts, filter]);
  const grouped = useMemo(() => groupByCategory(filtered), [filtered]);

  const orderedCategories = useMemo(
    () => CATEGORY_ORDER.filter((cat) => (grouped.get(cat)?.length ?? 0) > 0),
    [grouped]
  );

  const filterActive = isFilterActive(filter);

  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      <FilterBar
        filter={filter}
        onFilterChange={handleFilterChange}
        onClearFilters={handleClearFilters}
        isActive={filterActive}
        totalVisible={filtered.length}
        totalAll={prompts.length}
      />

      <main className="px-4 pt-8 pb-32 max-w-xl mx-auto w-full">
        {/* Hero */}
        <header className="mb-10 text-center">
          <h1
            className="text-[3rem] text-black leading-none tracking-tight"
            style={{ fontFamily: 'var(--font-hello-paris), sans-serif' }}
          >
            Framesbyashik
          </h1>
          <p className="text-[#666666] text-sm mt-2">
            On-Set Prompt Book · {prompts.length} prompts across {CATEGORY_ORDER.length} categories
          </p>
        </header>

        {orderedCategories.length === 0 ? (
          <div className="text-center py-20 text-[#666666]">
            <p
              className="text-2xl mb-2 text-black"
              style={{ fontFamily: 'var(--font-cormorant), Georgia, serif' }}
            >
              No prompts match
            </p>
            <p className="text-sm">Try a different word or clear your filters.</p>
          </div>
        ) : (
          orderedCategories.map((cat) => (
            <CategorySection
              key={cat}
              category={cat}
              prompts={grouped.get(cat) ?? []}
              shotIds={shotIds}
              onToggleShot={handleToggleShot}
            />
          ))
        )}
      </main>

      {/* Floating session badge */}
      <button
        onClick={() => setDrawerOpen(true)}
        className="fixed bottom-6 right-4 z-40 flex items-center gap-2 bg-black text-white rounded-full px-4 py-2.5 shadow-lg text-sm font-medium hover:bg-black/85 transition-colors"
        aria-label="Open shot-today checklist"
      >
        <span>✓</span>
        <span>{shotIds.size} / {prompts.length}</span>
      </button>

      {/* Scroll to top */}
      {showScrollTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 left-4 z-40 w-10 h-10 flex items-center justify-center bg-white border border-[#E5E5E5] rounded-full shadow-md text-black hover:border-black transition-colors"
          aria-label="Scroll to top"
        >
          <ArrowUp size={16} />
        </button>
      )}

      <ChecklistDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        shotIds={shotIds}
        allPrompts={prompts}
        onReset={handleResetSession}
      />
    </div>
  );
}
