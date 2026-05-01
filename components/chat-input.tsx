"use client";

import { useRef } from "react";

type ChatInputProps = {
  input: string;
  isStreaming: boolean;
  onInputChange: (value: string) => void;
  onSend: (value: string) => void;
};

export function ChatInput({
  input,
  isStreaming,
  onInputChange,
  onSend,
}: ChatInputProps) {
  const textAreaRef = useRef<HTMLTextAreaElement | null>(null);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSend(input);
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      onSend(input);
    }
  }

  function handleChange(event: React.ChangeEvent<HTMLTextAreaElement>) {
    onInputChange(event.target.value);

    const element = textAreaRef.current;

    if (!element) {
      return;
    }

    element.style.height = "0px";
    element.style.height = `${Math.min(element.scrollHeight, 180)}px`;
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[28px] border border-white/10 bg-white/[0.04] p-3 shadow-lg shadow-black/15"
    >
      <div className="flex items-end gap-3">
        <textarea
          ref={textAreaRef}
          rows={1}
          value={input}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          placeholder="Ask for resume feedback, AI job skills, portfolio improvements, or interview guidance..."
          disabled={isStreaming}
          className="max-h-[180px] min-h-[56px] flex-1 resize-none bg-transparent px-3 py-3 text-sm leading-7 text-zinc-100 outline-none placeholder:text-zinc-500"
        />

        <button
          type="submit"
          disabled={isStreaming || !input.trim()}
          className="inline-flex h-14 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#2563eb_0%,#22d3ee_100%)] px-5 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isStreaming ? "Thinking..." : "Send"}
        </button>
      </div>

      <div className="mt-3 flex items-center justify-between px-2 text-xs text-zinc-500">
        <span>Enter to send, Shift + Enter for a new line</span>
        <span>Streaming with OpenAI</span>
      </div>
    </form>
  );
}
