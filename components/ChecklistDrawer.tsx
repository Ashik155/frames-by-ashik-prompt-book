'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, RotateCcw } from 'lucide-react';
import { categoryLabels } from '@/lib/brand';
import type { PromptCard, Category } from '@/content/schema';

interface ChecklistDrawerProps {
  open: boolean;
  onClose: () => void;
  shotIds: Set<string>;
  allPrompts: PromptCard[];
  onReset: () => void;
}

export function ChecklistDrawer({
  open,
  onClose,
  shotIds,
  allPrompts,
  onReset,
}: ChecklistDrawerProps) {
  const shotPrompts = allPrompts.filter((p) => shotIds.has(p.id));

  const byCategory = shotPrompts.reduce<Record<Category, PromptCard[]>>(
    (acc, p) => {
      acc[p.category] = acc[p.category] ?? [];
      acc[p.category].push(p);
      return acc;
    },
    {} as Record<Category, PromptCard[]>
  );

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/25 z-50"
            onClick={onClose}
          />

          {/* Drawer */}
          <motion.div
            key="drawer"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed bottom-0 left-0 right-0 z-50 bg-white rounded-t-[16px] shadow-2xl max-h-[75vh] flex flex-col border-t border-[#E5E5E5]"
          >
            {/* Handle */}
            <div className="flex justify-center pt-3 pb-1">
              <div className="w-8 h-1 rounded-full bg-[#D4D4D4]" />
            </div>

            {/* Header */}
            <div className="flex items-center justify-between px-5 py-3 border-b border-[#E5E5E5]">
              <div>
                <h2 className="text-base font-semibold text-black tracking-tight">
                  Shot Today
                </h2>
                <p className="text-xs text-[#999] mt-0.5">
                  {shotIds.size} of {allPrompts.length} prompts
                </p>
              </div>
              <div className="flex items-center gap-2">
                {shotIds.size > 0 && (
                  <button
                    onClick={onReset}
                    className="flex items-center gap-1.5 text-xs text-[#666] hover:text-black px-3 py-1.5 rounded-md border border-[#E5E5E5] hover:border-black transition-colors"
                  >
                    <RotateCcw size={11} />
                    Reset session
                  </button>
                )}
                <button
                  onClick={onClose}
                  className="w-8 h-8 flex items-center justify-center rounded-md border border-[#E5E5E5] text-[#666] hover:text-black hover:border-black transition-colors"
                >
                  <X size={14} />
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="overflow-y-auto flex-1 px-5 py-4">
              {shotIds.size === 0 ? (
                <div className="text-center py-10 text-[#999]">
                  <p
                    className="text-2xl mb-2 text-black"
                    style={{ fontFamily: 'var(--font-cormorant), Georgia, serif' }}
                  >
                    Nothing yet
                  </p>
                  <p className="text-sm">Tap a card, expand it, and check &ldquo;Got it&rdquo; after you shoot.</p>
                </div>
              ) : (
                <div className="space-y-5">
                  {(Object.entries(byCategory) as [Category, PromptCard[]][]).map(([cat, prompts]) => (
                    <div key={cat}>
                      <p className="section-label mb-2">{categoryLabels[cat]}</p>
                      <ul className="space-y-2">
                        {prompts.map((p) => (
                          <li key={p.id} className="flex items-start gap-2 text-sm">
                            <span className="text-black mt-0.5 shrink-0">✓</span>
                            <div className="min-w-0">
                              <span className="font-medium text-black block">{p.name}</span>
                              <span className="text-[#999] italic truncate text-xs block">&ldquo;{p.verbal_cue}&rdquo;</span>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
