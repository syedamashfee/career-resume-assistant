"use client";

import { useEffect, useRef, useState } from "react";
import { useChat } from "@ai-sdk/react";
import type { UIMessage } from "ai";
import { ChatInput } from "@/components/chat-input";
import { ChatMessage } from "@/components/chat-message";
import { ResumeUploader } from "@/components/resume-uploader";
import { ChatSidebar } from "@/components/chat-sidebar";
import { PromptChips } from "@/components/prompt-chips";
import { TypingIndicator } from "@/components/typing-indicator";
import {
  buildResumePrompt,
  type ResumeActionId,
  suggestedPrompts,
} from "@/lib/assistant";
import { extractTextFromResume } from "@/lib/resume-parser";
import {
  CHAT_STORAGE_KEY,
  clearStoredMessages,
  loadStoredMessages,
  saveStoredMessages,
} from "@/lib/chat-storage";

export function ChatShell() {
  const [input, setInput] = useState("");
  const [copiedMessageId, setCopiedMessageId] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [resumeText, setResumeText] = useState("");
  const [resumeFileName, setResumeFileName] = useState<string | null>(null);
  const [targetRole, setTargetRole] = useState("");
  const [resumeError, setResumeError] = useState<string | null>(null);
  const [isParsingResume, setIsParsingResume] = useState(false);
  const hasHydratedRef = useRef(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const { messages, sendMessage, setMessages, status, error, clearError } =
    useChat({
      id: CHAT_STORAGE_KEY,
      onError: () => {
        setCopiedMessageId(null);
      },
    });

  const isStreaming = status === "submitted" || status === "streaming";

  useEffect(() => {
    const storedMessages = loadStoredMessages();

    if (storedMessages.length > 0) {
      setMessages(storedMessages);
    }

    hasHydratedRef.current = true;
  }, [setMessages]);

  useEffect(() => {
    if (!hasHydratedRef.current) {
      return;
    }

    saveStoredMessages(messages);
  }, [messages]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, status]);

  useEffect(() => {
    if (!copiedMessageId) {
      return;
    }

    const timeout = window.setTimeout(() => {
      setCopiedMessageId(null);
    }, 1400);

    return () => window.clearTimeout(timeout);
  }, [copiedMessageId]);

  const previewItems = messages
    .filter((message) => message.role !== "system")
    .slice(-8)
    .map((message) => ({
      id: message.id,
      role: message.role,
      preview:
        message.parts
          .filter((part) => part.type === "text")
          .map((part) => part.text)
          .join(" ")
          .trim() || "Untitled message",
    }));

  async function handleCopy(message: UIMessage) {
    const text = message.parts
      .filter((part) => part.type === "text")
      .map((part) => part.text)
      .join("\n")
      .trim();

    if (!text) {
      return;
    }

    try {
      await navigator.clipboard.writeText(text);
      setCopiedMessageId(message.id);
    } catch {
      setCopiedMessageId(null);
    }
  }

  function handleSend(nextText: string) {
    const trimmed = nextText.trim();

    if (!trimmed || isStreaming) {
      return;
    }

    clearError();
    sendMessage({ text: trimmed });
    setInput("");
  }

  function handlePromptSelect(prompt: string) {
    handleSend(prompt);
  }

  async function handleResumeFileSelect(file: File) {
    setResumeError(null);
    setIsParsingResume(true);

    try {
      const extractedText = await extractTextFromResume(file);

      if (!extractedText.trim()) {
        throw new Error(
          "No readable text was found in the file. Try a different resume export.",
        );
      }

      setResumeFileName(file.name);
      setResumeText(extractedText);
    } catch (error) {
      setResumeError(
        error instanceof Error
          ? error.message
          : "Failed to parse the selected resume file.",
      );
    } finally {
      setIsParsingResume(false);
    }
  }

  function handleResumeAction(action: ResumeActionId) {
    if (!resumeText.trim()) {
      setResumeError("Upload or paste your resume before running analysis.");
      return;
    }

    setResumeError(null);
    handleSend(
      buildResumePrompt({
        action,
        resumeText,
        targetRole,
      }),
    );
  }

  function handleClearResume() {
    setResumeText("");
    setResumeFileName(null);
    setTargetRole("");
    setResumeError(null);
    setIsParsingResume(false);
  }

  function handleClearChat() {
    setMessages([]);
    clearStoredMessages();
    setCopiedMessageId(null);
    clearError();
  }

  return (
    <main className="grid-overlay relative min-h-screen overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.08),_transparent_35%)]" />
      <div className="relative mx-auto flex min-h-screen max-w-7xl gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <ChatSidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          previewItems={previewItems}
          promptCount={suggestedPrompts.length}
          messageCount={messages.length}
          onClearChat={handleClearChat}
        />

        <section className="glass-panel flex min-h-[calc(100vh-2rem)] flex-1 flex-col overflow-hidden rounded-[28px] border border-white/10">
          <header className="border-b border-white/10 px-4 py-4 sm:px-6">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setSidebarOpen(true)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-sm text-white transition hover:border-cyan-300/30 hover:bg-white/10 lg:hidden"
                  aria-label="Open sidebar"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  >
                    <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
                  </svg>
                </button>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#2563eb_0%,#22d3ee_100%)] shadow-lg shadow-cyan-500/20">
                  <span className="text-lg font-semibold">CS</span>
                </div>
                <div>
                  <p className="text-lg font-semibold tracking-tight">
                    CareerSpark AI
                  </p>
                  <p className="text-sm text-zinc-400">
                    Career, resume, product, and UX coaching in one chat.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="hidden rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-200 sm:inline-flex">
                  {isStreaming ? "Streaming response" : "Ready to help"}
                </span>
                <button
                  type="button"
                  onClick={handleClearChat}
                  className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-200 transition hover:border-cyan-300/30 hover:bg-white/10"
                >
                  Clear chat
                </button>
              </div>
            </div>
          </header>

          <div className="flex flex-1 flex-col overflow-hidden">
            <div className="border-b border-white/10 px-4 py-4 sm:px-6">
              <PromptChips
                prompts={suggestedPrompts}
                disabled={isStreaming}
                onSelect={handlePromptSelect}
              />
              <ResumeUploader
                resumeText={resumeText}
                resumeFileName={resumeFileName}
                targetRole={targetRole}
                isParsing={isParsingResume}
                error={resumeError}
                onFileSelect={handleResumeFileSelect}
                onResumeTextChange={setResumeText}
                onTargetRoleChange={setTargetRole}
                onAction={handleResumeAction}
                onClear={handleClearResume}
              />
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-6">
              {messages.length === 0 ? (
                <div className="mx-auto flex max-w-3xl flex-col items-start gap-6 rounded-[28px] border border-white/10 bg-white/[0.03] p-8 shadow-2xl shadow-black/20">
                  <div className="inline-flex items-center rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.24em] text-cyan-200">
                    Portfolio-ready AI assistant
                  </div>
                  <div className="space-y-4">
                    <h1 className="max-w-2xl text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                      Sharpen your resume, portfolio, and AI career narrative.
                    </h1>
                    <p className="max-w-2xl text-base leading-7 text-zinc-400 sm:text-lg">
                      Ask for resume critiques, skill roadmap advice, portfolio
                      upgrades, and role-specific positioning. Responses stream
                      live and stay saved locally in your browser.
                    </p>
                  </div>
                  <div className="grid w-full gap-3 sm:grid-cols-3">
                    {suggestedPrompts.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => handlePromptSelect(prompt)}
                        className="rounded-2xl border border-white/10 bg-white/5 p-4 text-left text-sm text-zinc-200 transition hover:-translate-y-0.5 hover:border-cyan-300/40 hover:bg-white/8"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="mx-auto flex max-w-4xl flex-col gap-6">
                  {messages.map((message) => (
                    <ChatMessage
                      key={message.id}
                      message={message}
                      isCopied={copiedMessageId === message.id}
                      onCopy={
                        message.role === "assistant"
                          ? () => handleCopy(message)
                          : undefined
                      }
                    />
                  ))}
                  {isStreaming ? <TypingIndicator /> : null}
                  <div ref={messagesEndRef} />
                </div>
              )}
            </div>

            <div className="border-t border-white/10 px-4 py-4 sm:px-6">
              {error ? (
                <div className="mb-3 rounded-2xl border border-rose-400/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
                  {error.message}
                </div>
              ) : null}
              <ChatInput
                input={input}
                isStreaming={isStreaming}
                onInputChange={setInput}
                onSend={handleSend}
              />
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
