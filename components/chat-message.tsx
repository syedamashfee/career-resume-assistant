import type { UIMessage } from "ai";

type ChatMessageProps = {
  message: UIMessage;
  isCopied: boolean;
  onCopy?: () => void;
};

export function ChatMessage({
  message,
  isCopied,
  onCopy,
}: ChatMessageProps) {
  const isUser = message.role === "user";

  return (
    <article
      className={`message-copy-fade flex ${
        isUser ? "justify-end" : "justify-start"
      }`}
    >
      <div
        className={`max-w-3xl rounded-[28px] border px-5 py-4 shadow-lg shadow-black/10 sm:px-6 ${
          isUser
            ? "border-cyan-300/20 bg-[var(--color-user)] text-white"
            : "border-white/10 bg-[var(--color-ai)] text-zinc-100"
        }`}
      >
        <div className="mb-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span
              className={`inline-flex h-9 w-9 items-center justify-center rounded-2xl text-sm font-semibold ${
                isUser
                  ? "bg-white/15 text-white"
                  : "bg-cyan-400/10 text-cyan-200"
              }`}
            >
              {isUser ? "You" : "AI"}
            </span>
            <span className="text-sm font-medium text-inherit/80">
              {isUser ? "Candidate" : "CareerSpark"}
            </span>
          </div>

          {!isUser && onCopy ? (
            <button
              type="button"
              onClick={onCopy}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-zinc-200 transition hover:border-cyan-300/30 hover:bg-white/10"
            >
              {isCopied ? "Copied" : "Copy"}
            </button>
          ) : null}
        </div>

        <div className="space-y-3">
          {message.parts.map((part, index) => {
            if (part.type !== "text") {
              return null;
            }

            return (
              <div
                key={`${message.id}-${index}`}
                className={`whitespace-pre-wrap text-sm leading-7 sm:text-[15px] ${
                  isUser ? "text-white" : "text-zinc-200"
                }`}
              >
                {part.text}
              </div>
            );
          })}
        </div>
      </div>
    </article>
  );
}
