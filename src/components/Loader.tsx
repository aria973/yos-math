"use client";

export function Loader({ text }: { text?: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-slate-400">
      <div className="mb-5 h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-blue-600"></div>
      {text && (
        <div className="animate-pulse text-sm font-semibold tracking-wide">
          {text}
        </div>
      )}
    </div>
  );
}
