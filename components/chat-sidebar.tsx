type PreviewItem = {
  id: string;
  role: string;
  preview: string;
};

type ChatSidebarProps = {
  isOpen: boolean;
  onClose: () => void;
  previewItems: PreviewItem[];
  promptCount: number;
  messageCount: number;
  onClearChat: () => void;
};

export function ChatSidebar({
  isOpen,
  onClose,
  previewItems,
  promptCount,
  messageCount,
  onClearChat,
}: ChatSidebarProps) {
  return (
    <>
      <div
        className={`fixed inset-0 z-30 bg-black/60 transition lg:hidden ${
          isOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={onClose}
      />

      <aside
        className={`glass-panel fixed inset-y-4 left-4 z-40 flex w-[280px] flex-col rounded-[28px] border border-white/10 p-5 transition duration-200 lg:static lg:inset-auto lg:z-auto lg:flex lg:w-[320px] ${
          isOpen ? "translate-x-0" : "-translate-x-[120%] lg:translate-x-0"
        }`}
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-200">
              Workspace
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight">
              Session history
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-zinc-200 transition hover:bg-white/10 lg:hidden"
            aria-label="Close sidebar"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path d="m6 6 12 12M18 6 6 18" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
            <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">
              Messages
            </p>
            <p className="mt-2 text-2xl font-semibold">{messageCount}</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
            <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">
              Prompt chips
            </p>
            <p className="mt-2 text-2xl font-semibold">{promptCount}</p>
          </div>
        </div>

        <div className="mt-6 flex-1 overflow-hidden rounded-[24px] border border-white/10 bg-black/20">
          <div className="border-b border-white/10 px-4 py-3">
            <p className="text-sm font-medium text-zinc-300">Recent turns</p>
          </div>

          <div className="max-h-[46vh] overflow-y-auto px-3 py-3">
            {previewItems.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-white/10 px-4 py-8 text-center text-sm text-zinc-500">
                Your session timeline will appear here after the first message.
              </div>
            ) : (
              <ul className="space-y-2">
                {previewItems.map((item) => (
                  <li
                    key={item.id}
                    className="rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3"
                  >
                    <span className="text-[11px] uppercase tracking-[0.18em] text-zinc-500">
                      {item.role}
                    </span>
                    <p className="mt-1 line-clamp-3 text-sm leading-6 text-zinc-200">
                      {item.preview}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="mt-6 rounded-[24px] border border-cyan-400/15 bg-cyan-400/8 p-4">
          <p className="text-sm font-medium text-cyan-100">
            Local memory enabled
          </p>
          <p className="mt-2 text-sm leading-6 text-cyan-50/75">
            This chat stays in browser storage for portfolio demos without
            requiring auth or a database.
          </p>
        </div>

        <button
          type="button"
          onClick={onClearChat}
          className="mt-4 inline-flex items-center justify-center rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-zinc-200 transition hover:border-cyan-300/30 hover:bg-white/10"
        >
          Clear conversation
        </button>
      </aside>
    </>
  );
}
