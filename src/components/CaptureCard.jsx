import { useRef } from "react";
import { Camera, Check, RotateCcw } from "lucide-react";

export default function CaptureCard({
  label,
  tag,
  previewUrl,
  captured,
  onCapture,
}) {
  const inputRef = useRef(null);

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (file) onCapture(file);
    e.target.value = "";
  };

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className="group relative block h-72 w-full overflow-hidden rounded-2xl border border-line bg-surface shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
      >
        {!captured && (
          <>
            <span className="bracket-pulse absolute left-4 top-4 h-4 w-4 border-l-2 border-t-2 border-accent" />
            <span className="bracket-pulse absolute right-4 top-4 h-4 w-4 border-r-2 border-t-2 border-accent" />
            <span className="bracket-pulse absolute bottom-4 left-4 h-4 w-4 border-b-2 border-l-2 border-accent" />
            <span className="bracket-pulse absolute bottom-4 right-4 h-4 w-4 border-b-2 border-r-2 border-accent" />
          </>
        )}

        <span
          className={`absolute left-5 top-5 z-10 font-mono text-[11px] font-medium tracking-widest ${captured ? "text-accent" : "text-muted"}`}
        >
          {tag}
        </span>

        {captured && (
          <span className="absolute right-5 top-5 z-10 flex h-6 w-6 items-center justify-center rounded-full bg-accent text-white">
            <Check className="h-3.5 w-3.5" />
          </span>
        )}

        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2">
          {captured ? (
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-accent/10">
              <Check className="h-7 w-7 text-accent" />
            </span>
          ) : (
            <>
              <Camera className="h-7 w-7 text-muted" />
              <span className="text-sm text-muted">Tap to capture</span>
            </>
          )}
        </div>

        <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col items-center gap-1 px-5 py-4 text-center">
          <span
            className={`font-display text-base font-semibold ${captured ? "text-ink" : "text-ink"}`}
          >
            {label}
          </span>
          {captured && (
            <span className="flex items-center gap-1.5 text-xs font-medium text-muted">
              <RotateCcw className="h-3 w-3" /> Tap to retake
            </span>
          )}
        </div>
      </button>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        capture="environment"
        onChange={handleFile}
        className="hidden"
      />
    </div>
  );
}
