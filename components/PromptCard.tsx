'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Sun, Leaf, CheckCircle2, Circle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { categoryLabels } from '@/lib/brand';
import type { PromptCard as PromptCardType } from '@/content/schema';

interface PromptCardProps {
  prompt: PromptCardType;
  isShot: boolean;
  onToggleShot: (id: string) => void;
}

const difficultyDots = (level: 1 | 2 | 3) => (
  <span className="flex gap-0.5 items-center" aria-label={`Difficulty ${level} of 3`}>
    {[1, 2, 3].map((d) => (
      <span
        key={d}
        className={cn(
          'w-1.5 h-1.5 rounded-full',
          d <= level ? 'bg-black' : 'bg-[#D4D4D4]'
        )}
      />
    ))}
  </span>
);

const locationIcon = (val: 'in' | 'out' | 'either') => {
  if (val === 'in') return <span title="Indoors">🏠</span>;
  if (val === 'out') return <span title="Outdoors"><Leaf size={11} /></span>;
  return <span title="Either"><Sun size={11} /></span>;
};

export function PromptCard({ prompt, isShot, onToggleShot }: PromptCardProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <article
      className={cn(
        'rounded-lg overflow-hidden cursor-pointer transition-colors duration-150',
        'bg-white border',
        isShot ? 'border-black' : 'border-[#E5E5E5] hover:border-[#999]',
      )}
      onClick={() => setExpanded((v) => !v)}
    >
      {/* Collapsed content */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="pose-name text-[1.1rem] text-black leading-snug">
            {prompt.name}
          </h3>
          <motion.div
            animate={{ rotate: expanded ? 180 : 0 }}
            transition={{ duration: 0.2 }}
            className="shrink-0 mt-0.5"
          >
            <ChevronDown size={16} className="text-[#999]" />
          </motion.div>
        </div>

        <p className="verbal-cue mt-2 line-clamp-2">
          &ldquo;{prompt.verbal_cue}&rdquo;
        </p>

        {/* Tag row */}
        <div className="flex flex-wrap gap-1.5 mt-3 items-center">
          <span className="tag-pill px-2 py-0.5 rounded-md border border-[#E5E5E5] text-[#666]">
            {categoryLabels[prompt.category]}
          </span>
          <span className="tag-pill flex items-center gap-1 px-2 py-0.5 rounded-md border border-[#E5E5E5] text-[#666]">
            {difficultyDots(prompt.difficulty)}
          </span>
          {prompt.shy_friendly && (
            <span className="tag-pill px-2 py-0.5 rounded-md border border-[#E5E5E5] text-[#666]" title="Shy-friendly">
              🤍 Shy-ok
            </span>
          )}
          <span className="tag-pill flex items-center gap-1 px-2 py-0.5 rounded-md border border-[#E5E5E5] text-[#666]">
            {locationIcon(prompt.indoor_outdoor)}
            <span>{prompt.indoor_outdoor === 'in' ? 'Indoor' : prompt.indoor_outdoor === 'out' ? 'Outdoor' : 'Either'}</span>
          </span>
        </div>
      </div>

      {/* Expanded accordion */}
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            key="expanded"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
            style={{ overflow: 'hidden' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 pb-5">
              <div className="card-divider" />

              <DetailSection label="Pose / Action" content={prompt.pose_action} />
              <DetailSection label="Composition" content={prompt.composition} />
              <DetailSection label="Lens & Angle" content={prompt.lens_angle} />

              <div className="grid grid-cols-2 gap-x-4">
                <DetailSection label="Location" content={prompt.location} />
                <DetailSection label="Lighting" content={prompt.lighting} />
              </div>

              {prompt.shy_friendly && prompt.shy_activity && (
                <DetailSection label="Shy Trick" content={prompt.shy_activity} highlight />
              )}

              <DetailSection label="Pro Tip" content={prompt.pro_tip} highlight />

              {prompt.cultural_note && (
                <DetailSection label="Cultural Note" content={prompt.cultural_note} />
              )}

              {/* Got it checkbox */}
              <div className="card-divider" />
              <button
                className={cn(
                  'flex items-center gap-2 text-sm font-medium transition-colors',
                  isShot ? 'text-black' : 'text-[#666] hover:text-black'
                )}
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleShot(prompt.id);
                }}
                aria-pressed={isShot}
              >
                {isShot ? (
                  <CheckCircle2 size={16} className="text-black" />
                ) : (
                  <Circle size={16} />
                )}
                {isShot ? 'Got it ✓' : 'Got it'}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
}

function DetailSection({
  label,
  content,
  highlight = false,
}: {
  label: string;
  content: string;
  highlight?: boolean;
}) {
  return (
    <div className="mb-3">
      <p className="section-label">{label}</p>
      <p
        className={cn(
          'text-[0.875rem] leading-[1.65] text-black mt-0.5',
          highlight && 'bg-[#F5F5F5] rounded-md px-3 py-2 text-[#333]'
        )}
      >
        {content}
      </p>
    </div>
  );
}
