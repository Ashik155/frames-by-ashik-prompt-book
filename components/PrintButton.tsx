'use client';

export function PrintButton() {
  return (
    <button
      onClick={() => window.print()}
      className="px-4 py-2 bg-[#1C1C1E] text-white rounded-full text-sm font-medium hover:bg-[#1C1C1E]/80 transition-colors"
    >
      Print / Save PDF
    </button>
  );
}
