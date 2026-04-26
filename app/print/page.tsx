import promptData from '@/content/prompts.json';
import type { PromptBook, PromptCard } from '@/content/schema';
import { categoryLabels } from '@/lib/brand';
import { PrintButton } from '@/components/PrintButton';

const CATEGORY_ORDER = [
  'couple-freestyle', 'bride-solo', 'groom-solo', 'couple-wedding',
  'family-group', 'bridal-party', 'hindu-traditions', 'muslim-traditions',
  'sikh-traditions', 'christian-traditions', 'composition', 'shy-icebreakers',
] as const;

export default function PrintPage() {
  const book = promptData as PromptBook;
  const byCategory = new Map<string, PromptCard[]>();
  for (const p of book.prompts) {
    const arr = byCategory.get(p.category) ?? [];
    arr.push(p);
    byCategory.set(p.category, arr);
  }

  return (
    <div className="bg-white min-h-screen">
      {/* Print controls — hidden in print */}
      <div className="no-print sticky top-0 bg-white border-b px-6 py-3 flex items-center justify-between z-10">
        <span className="font-semibold text-[#1C1C1E]">Print Preview — A5 Zine</span>
        <PrintButton />
      </div>

      <div className="max-w-[148mm] mx-auto py-8 px-6">
        {/* Cover */}
        <div className="print-card text-center py-16 border-b-2 border-[#1C1C1E]/10 mb-8">
          <h1
            className="text-[3rem] font-semibold text-[#1C1C1E] leading-none"
            style={{ fontFamily: 'var(--font-cormorant), Georgia, serif' }}
          >
            Frames by Ashik
          </h1>
          <p className="mt-3 text-[#4A4A4D] italic text-sm">On-Set Prompt Book</p>
          <p className="mt-1 text-xs text-[#4A4A4D]">v{book.version} · {book.generated_at} · {book.prompts.length} prompts</p>
        </div>

        {/* TOC */}
        <div className="print-card mb-8">
          <h2
            className="text-xl font-semibold text-[#1C1C1E] mb-3"
            style={{ fontFamily: 'var(--font-cormorant), Georgia, serif' }}
          >
            Contents
          </h2>
          <ol className="space-y-1 text-sm text-[#4A4A4D]">
            {CATEGORY_ORDER.map((cat, i) => {
              const count = byCategory.get(cat)?.length ?? 0;
              return count > 0 ? (
                <li key={cat} className="flex items-baseline justify-between">
                  <span>{i + 1}. {categoryLabels[cat]}</span>
                  <span className="text-xs">{count} prompts</span>
                </li>
              ) : null;
            })}
          </ol>
        </div>

        {/* Category sections */}
        {CATEGORY_ORDER.map((cat) => {
          const prompts = byCategory.get(cat);
          if (!prompts?.length) return null;
          return (
            <div key={cat} className="mb-8">
              <h2
                className="text-2xl font-semibold text-[#1C1C1E] border-b border-[#C9A84C]/40 pb-1 mb-4"
                style={{ fontFamily: 'var(--font-cormorant), Georgia, serif' }}
              >
                {categoryLabels[cat]}
              </h2>
              <div className="space-y-6">
                {prompts.map((p) => (
                  <PrintCard key={p.id} prompt={p} />
                ))}
              </div>
            </div>
          );
        })}

        {/* Alphabetical index */}
        <div className="print-card mt-8 border-t-2 border-[#1C1C1E]/10 pt-8">
          <h2
            className="text-2xl font-semibold text-[#1C1C1E] mb-4"
            style={{ fontFamily: 'var(--font-cormorant), Georgia, serif' }}
          >
            Index
          </h2>
          <div className="columns-2 gap-4 text-xs text-[#4A4A4D]">
            {[...book.prompts]
              .sort((a, b) => a.name.localeCompare(b.name))
              .map((p) => (
                <div key={p.id} className="flex justify-between mb-0.5">
                  <span>{p.name}</span>
                  <span className="text-[#C9A84C]">{p.id}</span>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function PrintCard({ prompt }: { prompt: PromptCard }) {
  return (
    <div className="print-card border border-[#1C1C1E]/10 rounded-lg p-4">
      <div className="flex items-start justify-between gap-2 mb-2">
        <h3
          className="text-lg font-semibold text-[#1C1C1E] leading-tight"
          style={{ fontFamily: 'var(--font-cormorant), Georgia, serif', fontVariant: 'small-caps' }}
        >
          {prompt.name}
        </h3>
        <span className="text-xs text-[#C9A84C] shrink-0 mt-0.5">{prompt.id}</span>
      </div>

      <p className="italic text-sm text-[#4A4A4D] mb-3">&ldquo;{prompt.verbal_cue}&rdquo;</p>

      <div className="space-y-2 text-xs">
        <PrintField label="Pose" content={prompt.pose_action} />
        <PrintField label="Composition" content={prompt.composition} />
        <PrintField label="Lens" content={prompt.lens_angle} />
        <PrintField label="Location" content={prompt.location} />
        <PrintField label="Lighting" content={prompt.lighting} />
        <PrintField label="Pro Tip" content={prompt.pro_tip} />
        {prompt.cultural_note && <PrintField label="Cultural Note" content={prompt.cultural_note} />}
      </div>
    </div>
  );
}

function PrintField({ label, content }: { label: string; content: string }) {
  return (
    <div>
      <span className="font-semibold text-[#C9A84C] uppercase tracking-wide text-[0.65rem]">{label} </span>
      <span className="text-[#1C1C1E]">{content}</span>
    </div>
  );
}
