import { useRef, useState } from "react";
import { FileText, Camera, Upload, Check, RotateCcw } from "lucide-react";

export default function InvoiceCard({
  label = "Invoice",
  tag = "INVOICE",
  item,
  onCapture,
}) {
  const [showChoice, setShowChoice] = useState(false);
  const cameraInputRef = useRef(null);
  const fileInputRef = useRef(null);

  const captured = Boolean(item);

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (file) onCapture(file);
    e.target.value = "";
    setShowChoice(false);
  };

  return (
    <div className="relative">
      {/* Invisible overlay to close dropdown on outside click */}
      {showChoice && (
        <div
          className="fixed inset-0 z-20"
          onClick={() => setShowChoice(false)}
        />
      )}

      <button
        type="button"
        onClick={() => setShowChoice((v) => !v)}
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
              <FileText className="h-7 w-7 text-muted" />
              <span className="text-sm text-muted">Tap to upload</span>
            </>
          )}
        </div>

        <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col items-center gap-1 px-5 py-4 text-center">
          <span className="font-display text-base font-semibold text-ink">
            {label}
          </span>
          {captured && (
            <span className="flex items-center gap-1.5 text-xs font-medium text-muted">
              <RotateCcw className="h-3 w-3" /> Tap to replace
            </span>
          )}
        </div>
      </button>

      {showChoice && (
        <div className="absolute left-0 top-full z-30 mt-2 w-56 overflow-hidden rounded-xl border border-line bg-surface shadow-lg">
          <button
            type="button"
            onClick={() => cameraInputRef.current?.click()}
            className="flex w-full items-center gap-2 px-4 py-3 text-sm text-ink hover:bg-canvas"
          >
            <Camera className="h-4 w-4 text-accent" /> Take Photo
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="flex w-full items-center gap-2 px-4 py-3 text-sm text-ink hover:bg-canvas"
          >
            <Upload className="h-4 w-4 text-accent" /> Choose File
          </button>
        </div>
      )}

      <input
        ref={cameraInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        onChange={handleFile}
        className="hidden"
      />
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*,application/pdf,.doc,.docx"
        onChange={handleFile}
        className="hidden"
      />
    </div>
  );
}
