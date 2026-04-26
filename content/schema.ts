import { z } from 'zod';

export const CategorySchema = z.enum([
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
]);

export const PromptCardSchema = z.object({
  id: z.string(),
  name: z.string(),
  category: CategorySchema,
  verbal_cue: z.string(),
  pose_action: z.string(),
  composition: z.string(),
  lens_angle: z.string(),
  location: z.string(),
  lighting: z.string(),
  shy_friendly: z.boolean(),
  shy_activity: z.string().optional(),
  difficulty: z.union([z.literal(1), z.literal(2), z.literal(3)]),
  indoor_outdoor: z.enum(['in', 'out', 'either']),
  pro_tip: z.string(),
  cultural_note: z.string().optional(),
});

export const PromptBookSchema = z.object({
  version: z.string(),
  generated_at: z.string(),
  prompts: z.array(PromptCardSchema),
});

export type Category = z.infer<typeof CategorySchema>;
export type PromptCard = z.infer<typeof PromptCardSchema>;
export type PromptBook = z.infer<typeof PromptBookSchema>;
