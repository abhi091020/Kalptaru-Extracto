import { Eye, FileText, File as FileIcon, Trash2 } from "lucide-react";

export default function PreviewPanel({ slots, uploads, onView, onDelete }) {
  const getItem = (slot) => uploads.find((u) => u.slot === slot);

  return (
    <section className="rounded-2xl border border-line bg-surface p-6 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-display text-sm font-semibold text-ink">
          Captured Files
        </h2>
        <span className="font-mono text-[11px] text-muted">
          {uploads.length}/{slots.length} CAPTURED
        </span>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {slots.map(({ slot, label, number }) => {
          const item = getItem(slot);
          const captured = Boolean(item);

          return (
            <div key={slot} className="flex flex-col items-center gap-2">
              <div
                className="relative w-full overflow-hidden rounded-xl border border-line bg-canvas"
                style={{ height: "240px" }}
              >
                {/* Number badge */}
                {/* <span className="absolute left-2 top-2 z-10 flex h-6 w-6 items-center justify-center rounded-full bg-surface font-mono text-xs font-semibold text-muted shadow-sm">
                  {number}
                </span> */}

                {captured ? (
                  <>
                    {item.kind === "image" ? (
                      <img
                        src={item.url}
                        alt={label}
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                    ) : item.kind === "pdf" ? (
                      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-rose-400">
                        <FileText className="h-8 w-8" />
                        <span className="font-mono text-[10px]">PDF</span>
                      </div>
                    ) : (
                      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-blue-400">
                        <FileIcon className="h-8 w-8" />
                        <span className="font-mono text-[10px]">DOC</span>
                      </div>
                    )}

                    {/* Eye overlay */}
                    <button
                      type="button"
                      onClick={() => onView(item)}
                      className="group absolute inset-0 flex items-center justify-center bg-ink/0 transition hover:bg-ink/40"
                    >
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-ink opacity-0 shadow transition group-hover:opacity-100">
                        <Eye className="h-4 w-4" />
                      </span>
                    </button>

                    {/* Delete button */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onDelete(slot);
                      }}
                      className="absolute right-2 top-2 z-20 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-rose-500 shadow transition hover:bg-rose-500 hover:text-white"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </>
                ) : null}
              </div>

              <span className="font-mono text-xs text-muted">{label}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
