export function TypingIndicator() {
  return (
    <div className="flex justify-start">
      <div className="rounded-[28px] border border-white/10 bg-[var(--color-ai)] px-5 py-4 shadow-lg shadow-black/10">
        <div className="mb-3 flex items-center gap-3">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-cyan-400/10 text-sm font-semibold text-cyan-200">
            AI
          </span>
          <span className="text-sm font-medium text-zinc-300">CareerSpark</span>
        </div>

        <div className="flex items-center gap-2">
          <span className="typing-dot h-2.5 w-2.5 rounded-full bg-cyan-300" />
          <span className="typing-dot h-2.5 w-2.5 rounded-full bg-cyan-300" />
          <span className="typing-dot h-2.5 w-2.5 rounded-full bg-cyan-300" />
        </div>
      </div>
    </div>
  );
}
