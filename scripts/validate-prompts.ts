import { readFileSync } from 'fs';
import { join } from 'path';
import { PromptBookSchema } from '../content/schema';

const QUOTAS: Record<string, number> = {
  'couple-freestyle': 25,
  'bride-solo': 15,
  'groom-solo': 10,
  'couple-wedding': 20,
  'family-group': 10,
  'bridal-party': 10,
  'hindu-traditions': 15,
  'muslim-traditions': 10,
  'sikh-traditions': 10,
  'christian-traditions': 10,
  'composition': 15,
  'shy-icebreakers': 10,
};

const TRADITION_CATEGORIES = new Set([
  'hindu-traditions',
  'muslim-traditions',
  'sikh-traditions',
  'christian-traditions',
]);

function main() {
  const raw = readFileSync(join(process.cwd(), 'content/prompts.json'), 'utf-8');
  const data = JSON.parse(raw);

  const result = PromptBookSchema.safeParse(data);
  if (!result.success) {
    console.error('❌ Schema validation failed:');
    console.error(result.error.format());
    process.exit(1);
  }

  const { prompts } = result.data;
  const errors: string[] = [];

  // Total count
  if (prompts.length < 160) {
    errors.push(`Total prompts: ${prompts.length} — need ≥ 160`);
  }

  // Category quotas
  const counts: Record<string, number> = {};
  for (const p of prompts) {
    counts[p.category] = (counts[p.category] ?? 0) + 1;
  }
  for (const [cat, min] of Object.entries(QUOTAS)) {
    const actual = counts[cat] ?? 0;
    if (actual < min) {
      errors.push(`${cat}: ${actual} / ${min} required`);
    }
  }

  // shy_activity required when shy_friendly
  const missingShyActivity = prompts.filter((p) => p.shy_friendly && !p.shy_activity);
  if (missingShyActivity.length > 0) {
    errors.push(`Missing shy_activity on: ${missingShyActivity.map((p) => p.id).join(', ')}`);
  }

  // cultural_note required for tradition categories
  const missingCulturalNote = prompts.filter(
    (p) => TRADITION_CATEGORIES.has(p.category) && !p.cultural_note
  );
  if (missingCulturalNote.length > 0) {
    errors.push(`Missing cultural_note on: ${missingCulturalNote.map((p) => p.id).join(', ')}`);
  }

  // Unique IDs
  const ids = new Set<string>();
  for (const p of prompts) {
    if (ids.has(p.id)) errors.push(`Duplicate id: ${p.id}`);
    ids.add(p.id);
  }

  if (errors.length > 0) {
    console.error('\n❌ Validation failed:\n');
    for (const e of errors) console.error(`  • ${e}`);
    process.exit(1);
  }

  console.log(`✅ ${prompts.length} prompts valid. All quotas met. All IDs unique.`);
}

main();
