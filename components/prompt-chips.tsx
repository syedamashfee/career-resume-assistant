type PromptChipsProps = {
  prompts: string[];
  disabled: boolean;
  onSelect: (prompt: string) => void;
};

export function PromptChips({
  prompts,
  disabled,
  onSelect,
}: PromptChipsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {prompts.map((prompt) => (
        <button
          key={prompt}
          type="button"
          disabled={disabled}
          onClick={() => onSelect(prompt)}
          className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-200 transition hover:-translate-y-0.5 hover:border-cyan-300/40 hover:bg-white/8 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {prompt}
        </button>
      ))}
    </div>
  );
}
