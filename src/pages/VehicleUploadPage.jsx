import { useState } from "react";
import Header from "../components/Header";
import CaptureCard from "../components/CaptureCard";
import InvoiceCard from "../components/InvoiceCard";
import PreviewPanel from "../components/PreviewPanel";
import PreviewModal from "../components/PreviewModal";
import ExtractionResult from "../components/ExtractionResult";
import { extractChallan } from "../services/extractionService";
import { uploadVehiclePhotos } from "../services/uploadService";
import { Loader2, Zap } from "lucide-react";

const SLOTS = [
  { slot: "invoice", label: "Invoice", number: 1 },
  { slot: "front", label: "Vehicle Front", number: 2 },
  { slot: "back", label: "Vehicle Back", number: 3 },
];

const getFileKind = (file) => {
  if (file.type.startsWith("image/")) return "image";
  if (file.type === "application/pdf") return "pdf";
  if (
    file.type === "application/msword" ||
    file.type ===
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
  )
    return "doc";
  return "other";
};

export default function VehicleUploadPage() {
  const [uploads, setUploads] = useState([]);
  const [activeItem, setActiveItem] = useState(null);
  const [direction, setDirection] = useState("inward");
  const [loading, setLoading] = useState(false);
  const [applying, setApplying] = useState(false);
  const [error, setError] = useState(null);
  const [extractResult, setExtractResult] = useState(null);
  const [uploadResult, setUploadResult] = useState(null);

  const addUpload = (slot, label, file) => {
    const kind = getFileKind(file);
    const url = URL.createObjectURL(file);
    const newItem = {
      id: `${slot}-${Date.now()}`,
      slot,
      label,
      file,
      url,
      kind,
    };
    setUploads((prev) => [...prev.filter((u) => u.slot !== slot), newItem]);
    setExtractResult(null);
    setUploadResult(null);
    setError(null);
  };

  const deleteUpload = (slot) => {
    setUploads((prev) => prev.filter((u) => u.slot !== slot));
    setExtractResult(null);
    setUploadResult(null);
    setError(null);
  };

  const getItem = (slot) => uploads.find((u) => u.slot === slot);

  const invoiceItem = getItem("invoice");
  const frontItem = getItem("front");
  const backItem = getItem("back");
  const canExtract = Boolean(invoiceItem);
  const completed = uploads.length;
  const total = 3;

  // Step 1 — Extract only (OCR + LLM, no photo upload yet)
  const handleExtract = async () => {
    if (!invoiceItem) return;
    setLoading(true);
    setError(null);
    setExtractResult(null);
    setUploadResult(null);

    try {
      const extraction = await extractChallan(invoiceItem.file, direction);
      setExtractResult(extraction);
    } catch (err) {
      setError(err.message || "Extraction failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Step 2A — Apply: upload vehicle photos then reset
  const handleApply = async () => {
    setApplying(true);
    setError(null);

    try {
      if (frontItem || backItem) {
        const upload = await uploadVehiclePhotos(
          frontItem?.file ?? null,
          backItem?.file ?? null,
          direction,
        );
        setUploadResult(upload);
      }
    } catch (err) {
      setError(err.message || "Photo upload failed.");
      setApplying(false);
      return;
    }

    // Small delay so user sees upload result before reset
    setTimeout(() => {
      setUploads([]);
      setExtractResult(null);
      setUploadResult(null);
      setError(null);
      setApplying(false);
    }, 1200);
  };

  // Step 2B — Reject: discard everything, no upload
  const handleReject = () => {
    setUploads([]);
    setExtractResult(null);
    setUploadResult(null);
    setError(null);
  };

  return (
    <div className="min-h-screen w-full bg-canvas font-body">
      <Header />

      <main className="mx-auto flex max-w-[1600px] flex-col gap-4 px-12 py-4">
        {/* Title */}
        <div>
          <p className="font-mono text-xs tracking-widest text-accent">
            VEHICLE INTAKE
          </p>
          <h1 className="mt-1 font-display text-2xl font-semibold text-ink">
            Capture vehicle documents
          </h1>
          <p className="mt-1 text-sm text-muted">
            Front, back, and invoice — three captures to complete extraction.
          </p>
        </div>

        {/* Capture Cards */}
        <div className="grid grid-cols-3 gap-6">
          <InvoiceCard
            label="Invoice"
            tag="INVOICE"
            item={invoiceItem}
            onCapture={(file) => addUpload("invoice", "Invoice", file)}
          />
          <CaptureCard
            label="Vehicle Front"
            tag="FRONT"
            previewUrl={frontItem?.url}
            captured={Boolean(frontItem)}
            onCapture={(file) => addUpload("front", "Vehicle Front", file)}
          />
          <CaptureCard
            label="Vehicle Back"
            tag="BACK"
            previewUrl={backItem?.url}
            captured={Boolean(backItem)}
            onCapture={(file) => addUpload("back", "Vehicle Back", file)}
          />
        </div>

        {/* Preview Panel */}
        <PreviewPanel
          slots={SLOTS}
          uploads={uploads}
          onView={setActiveItem}
          onDelete={deleteUpload}
        />

        {/* Bottom Bar */}
        <div className="flex items-center justify-between gap-4">
          {/* Counter */}
          <div className="flex items-center gap-2 rounded-full border border-line bg-surface px-5 py-2">
            <span className="font-mono text-xs font-medium tracking-wide text-muted">
              {completed}/{total} CAPTURED
            </span>
            <div className="flex gap-1">
              {Array.from({ length: total }).map((_, i) => (
                <span
                  key={i}
                  className={`h-1.5 w-1.5 rounded-full ${i < completed ? "bg-accent" : "bg-line"}`}
                />
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Direction Toggle */}
            <div className="flex overflow-hidden rounded-full border border-line bg-surface">
              {["inward", "outward", "returnable"].map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDirection(d)}
                  className={`px-4 py-2 font-mono text-xs font-medium tracking-widest transition ${
                    direction === d
                      ? "bg-accent text-white"
                      : "text-muted hover:text-ink"
                  }`}
                >
                  {d.toUpperCase()}
                </button>
              ))}
            </div>

            {/* Extract Button */}
            <button
              type="button"
              onClick={handleExtract}
              disabled={!canExtract || loading}
              className={`flex items-center gap-2 rounded-full px-6 py-2 font-mono text-xs font-semibold tracking-widest transition ${
                canExtract && !loading
                  ? "bg-accent text-white hover:bg-accent/90"
                  : "cursor-not-allowed bg-line text-muted"
              }`}
            >
              {loading ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Zap className="h-3.5 w-3.5" />
              )}
              {loading ? "EXTRACTING..." : "EXTRACT"}
            </button>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="rounded-xl border border-rose-300 bg-rose-50 px-4 py-3 text-sm text-rose-600">
            {error}
          </div>
        )}

        {/* Extraction Result */}
        {extractResult && (
          <ExtractionResult
            result={extractResult}
            uploadResult={uploadResult}
            applying={applying}
            onApply={handleApply}
            onReject={handleReject}
          />
        )}
      </main>

      <PreviewModal item={activeItem} onClose={() => setActiveItem(null)} />
    </div>
  );
}
