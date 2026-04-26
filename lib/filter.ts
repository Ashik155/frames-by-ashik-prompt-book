import type { PromptCard, Category } from '@/content/schema';

export interface FilterState {
  search: string;
  category: Category | null;
  shyOnly: boolean;
  difficulty: 1 | 2 | 3 | null;
  indoorOutdoor: 'in' | 'out' | 'either' | null;
}

export const defaultFilter: FilterState = {
  search: '',
  category: null,
  shyOnly: false,
  difficulty: null,
  indoorOutdoor: null,
};

export function isFilterActive(filter: FilterState): boolean {
  return (
    filter.search !== '' ||
    filter.category !== null ||
    filter.shyOnly ||
    filter.difficulty !== null ||
    filter.indoorOutdoor !== null
  );
}

export function filterPrompts(prompts: PromptCard[], filter: FilterState): PromptCard[] {
  return prompts.filter((p) => {
    if (filter.search) {
      const q = filter.search.toLowerCase();
      const haystack = `${p.name} ${p.verbal_cue} ${p.pose_action}`.toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    if (filter.category && p.category !== filter.category) return false;
    if (filter.shyOnly && !p.shy_friendly) return false;
    if (filter.difficulty !== null && p.difficulty !== filter.difficulty) return false;
    if (filter.indoorOutdoor !== null) {
      if (filter.indoorOutdoor === 'in' && p.indoor_outdoor === 'out') return false;
      if (filter.indoorOutdoor === 'out' && p.indoor_outdoor === 'in') return false;
    }
    return true;
  });
}

export function groupByCategory(prompts: PromptCard[]): Map<Category, PromptCard[]> {
  const map = new Map<Category, PromptCard[]>();
  for (const p of prompts) {
    const existing = map.get(p.category) ?? [];
    existing.push(p);
    map.set(p.category, existing);
  }
  return map;
}
