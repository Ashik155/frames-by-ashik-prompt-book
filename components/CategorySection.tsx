import { categoryIntros, categoryLabels } from '@/lib/brand';
import { PromptCard } from './PromptCard';
import type { PromptCard as PromptCardType, Category } from '@/content/schema';

interface CategorySectionProps {
  category: Category;
  prompts: PromptCardType[];
  shotIds: Set<string>;
  onToggleShot: (id: string) => void;
}

export function CategorySection({ category, prompts, shotIds, onToggleShot }: CategorySectionProps) {
  if (prompts.length === 0) return null;

  return (
    <section id={`cat-${category}`} className="mb-10">
      <div className="mb-4 pb-3 border-b border-[#E5E5E5]">
        <h2 className="text-xl font-semibold text-black leading-tight tracking-tight">
          {categoryLabels[category]}
        </h2>
        <p className="text-sm text-[#666] mt-0.5 leading-relaxed">
          {categoryIntros[category]}
        </p>
      </div>

      <div className="flex flex-col gap-3">
        {prompts.map((prompt) => (
          <PromptCard
            key={prompt.id}
            prompt={prompt}
            isShot={shotIds.has(prompt.id)}
            onToggleShot={onToggleShot}
          />
        ))}
      </div>
    </section>
  );
}
