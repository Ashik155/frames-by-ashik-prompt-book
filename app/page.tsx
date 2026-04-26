import promptData from '@/content/prompts.json';
import { PromptBookClient } from '@/components/PromptBookClient';
import type { PromptBook } from '@/content/schema';

export default function HomePage() {
  const book = promptData as PromptBook;
  return <PromptBookClient prompts={book.prompts} />;
}
