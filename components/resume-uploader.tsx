"use client";

import { resumeActions, type ResumeActionId } from "@/lib/assistant";

type ResumeUploaderProps = {
  resumeText: string;
  resumeFileName: string | null;
  targetRole: string;
  isParsing: boolean;
  error: string | null;
  onFileSelect: (file: File) => void;
  onResumeTextChange: (value: string) => void;
  onTargetRoleChange: (value: string) => void;
  onAction: (action: ResumeActionId) => void;
  onClear: () => void;
};

export function ResumeUploader({
  resumeText,
  resumeFileName,
  targetRole,
  isParsing,
  error,
  onFileSelect,
  onResumeTextChange,
  onTargetRoleChange,
  onAction,
  onClear,
}: ResumeUploaderProps) {
  return (
    <section className="mt-4 rounded-[28px] border border-white/10 bg-white/[0.03] p-4 sm:p-5">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-200">
            Resume assistant
          </p>
          <h3 className="mt-2 text-xl font-semibold tracking-tight text-white">
            Upload a resume and turn it into a structured review.
          </h3>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-400">
            Supports PDF, DOCX, TXT, and Markdown. The extracted resume text
            stays client-side until you choose to send it to the chat model.
          </p>
        </div>

        <button
          type="button"
          onClick={onClear}
          className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-200 transition hover:border-cyan-300/30 hover:bg-white/10"
        >
          Clear resume
        </button>
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-4">
          <label className="flex cursor-pointer flex-col items-center justify-center rounded-[24px] border border-dashed border-cyan-300/20 bg-cyan-400/5 px-6 py-8 text-center transition hover:border-cyan-300/40 hover:bg-cyan-400/8">
            <input
              type="file"
              accept=".pdf,.docx,.txt,.md"
              className="hidden"
              onChange={(event) => {
                const file = event.target.files?.[0];

                if (file) {
                  onFileSelect(file);
                }

                event.currentTarget.value = "";
              }}
            />
            <span className="rounded-full border border-cyan-300/20 bg-white/8 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-cyan-100">
              {isParsing ? "Parsing resume..." : "Upload resume"}
            </span>
            <p className="mt-4 text-sm font-medium text-zinc-100">
              {resumeFileName ?? "Choose a file or replace the current resume"}
            </p>
            <p className="mt-2 text-xs text-zinc-500">
              PDF, DOCX, TXT, MD
            </p>
          </label>

          <div>
            <div className="mb-2 flex items-center justify-between">
              <label
                htmlFor="resume-text"
                className="text-sm font-medium text-zinc-200"
              >
                Resume text
              </label>
              <span className="text-xs text-zinc-500">
                {resumeText.trim().length} characters
              </span>
            </div>
            <textarea
              id="resume-text"
              value={resumeText}
              onChange={(event) => onResumeTextChange(event.target.value)}
              placeholder="Paste your resume here if you do not want to upload a file."
              className="min-h-[230px] w-full rounded-[24px] border border-white/10 bg-black/20 px-4 py-4 text-sm leading-7 text-zinc-100 outline-none placeholder:text-zinc-500"
            />
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label
              htmlFor="target-role"
              className="mb-2 block text-sm font-medium text-zinc-200"
            >
              Target role
            </label>
            <input
              id="target-role"
              value={targetRole}
              onChange={(event) => onTargetRoleChange(event.target.value)}
              placeholder="Example: AI Product Manager, UX Designer, Frontend Engineer"
              className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-zinc-100 outline-none placeholder:text-zinc-500"
            />
          </div>

          {error ? (
            <div className="rounded-2xl border border-rose-400/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
              {error}
            </div>
          ) : null}

          <div className="rounded-[24px] border border-white/10 bg-black/20 p-4">
            <p className="text-sm font-medium text-zinc-100">
              Resume actions
            </p>
            <div className="mt-3 space-y-3">
              {resumeActions.map((action) => (
                <button
                  key={action.id}
                  type="button"
                  onClick={() => onAction(action.id)}
                  disabled={!resumeText.trim() || isParsing}
                  className="w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-left transition hover:border-cyan-300/30 hover:bg-white/[0.06] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <div className="text-sm font-medium text-zinc-100">
                    {action.label}
                  </div>
                  <div className="mt-1 text-xs leading-5 text-zinc-500">
                    {action.description}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-[24px] border border-white/10 bg-white/[0.02] p-4">
            <p className="text-sm font-medium text-zinc-100">
              Best results
            </p>
            <ul className="mt-3 space-y-2 text-sm leading-6 text-zinc-400">
              <li>Use the target role field for sharper feedback.</li>
              <li>Remove sensitive personal data before sending.</li>
              <li>Paste or upload the most recent resume version.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
