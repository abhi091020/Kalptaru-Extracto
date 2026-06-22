import {
  CheckCircle,
  MapPin,
  Truck,
  Package,
  User,
  FileText,
  Check,
  X,
  FolderOpen,
} from "lucide-react";

const Field = ({ label, value }) => {
  if (!value) return null;
  return (
    <div className="flex flex-col gap-0.5">
      <span className="font-mono text-[10px] tracking-widest text-muted uppercase">
        {label}
      </span>
      <span className="text-sm text-ink">{value}</span>
    </div>
  );
};

const Section = ({ icon: Icon, title, children }) => (
  <div className="rounded-xl border border-line bg-canvas p-4">
    <div className="mb-3 flex items-center gap-2">
      <Icon className="h-4 w-4 text-accent" />
      <h3 className="font-mono text-[11px] font-semibold tracking-widest text-accent uppercase">
        {title}
      </h3>
    </div>
    <div className="grid grid-cols-2 gap-3">{children}</div>
  </div>
);

export default function ExtractionResult({
  result,
  uploadResult,
  onApply,
  onReject,
}) {
  if (!result?.success) return null;

  const { extracted_data: d, document_type, stored_files } = result;

  return (
    <div className="flex flex-col gap-4 pb-8">
      {/* Header */}
      <div className="flex items-center justify-between rounded-xl border border-accent/30 bg-accent/5 px-4 py-3">
        <div className="flex items-center gap-2">
          <CheckCircle className="h-5 w-5 text-accent" />
          <span className="font-display text-sm font-semibold text-ink">
            {document_type}
          </span>
        </div>
        <span className="font-mono text-[10px] tracking-widest text-muted">
          {d.document_metadata?.date}
        </span>
      </div>

      {/* Document Info */}
      <Section icon={FileText} title="Document Info">
        <Field label="Form No" value={d.document_metadata?.form_number} />
        <Field label="MTN No" value={d.document_metadata?.mtn_number} />
        <Field
          label="Gate Pass No"
          value={d.document_metadata?.gate_pass_number}
        />
        <Field label="Project Site" value={d.document_metadata?.project_site} />
      </Section>

      {/* Issuer */}
      <Section icon={User} title="Issuer">
        <Field label="Company" value={d.issuer_details?.company_name} />
        <Field label="Issued To" value={d.issuer_details?.issued_to} />
        <div className="col-span-2">
          <Field label="Address" value={d.issuer_details?.address} />
        </div>
      </Section>

      {/* Source & Destination */}
      <Section icon={MapPin} title="Source & Destination">
        <Field label="From" value={d.source_destination?.source_site} />
        <Field label="To" value={d.source_destination?.destination_site} />
        <Field label="Reason" value={d.receiver_details?.reason} />
        <Field label="Remarks" value={d.source_destination?.remarks} />
      </Section>

      {/* Transporter */}
      <Section icon={Truck} title="Transporter">
        <Field
          label="Vehicle No"
          value={d.transporter_details?.vehicle_number}
        />
        <Field label="LR / BL No" value={d.transporter_details?.lr_number} />
        <Field
          label="Transporter"
          value={d.transporter_details?.transporter_name}
        />
      </Section>

      {/* Items Table */}
      {d.items?.length > 0 && (
        <div className="rounded-xl border border-line bg-canvas p-4">
          <div className="mb-3 flex items-center gap-2">
            <Package className="h-4 w-4 text-accent" />
            <h3 className="font-mono text-[11px] font-semibold tracking-widest text-accent uppercase">
              Items
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-line">
                  <th className="pb-2 text-left font-mono text-[10px] tracking-widest text-muted">
                    #
                  </th>
                  <th className="pb-2 text-left font-mono text-[10px] tracking-widest text-muted">
                    Description
                  </th>
                  <th className="pb-2 text-right font-mono text-[10px] tracking-widest text-muted">
                    Qty
                  </th>
                  <th className="pb-2 text-right font-mono text-[10px] tracking-widest text-muted">
                    Unit
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {d.items.map((item) => (
                  <tr key={item.sr_no}>
                    <td className="py-2 text-muted">{item.sr_no}</td>
                    <td className="py-2 text-ink">{item.description}</td>
                    <td className="py-2 text-right text-ink">
                      {item.quantity}
                    </td>
                    <td className="py-2 text-right text-muted">
                      {item.unit ?? "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Saved Files */}
      {(stored_files || uploadResult) && (
        <div className="rounded-xl border border-line bg-canvas p-4">
          <div className="mb-3 flex items-center gap-2">
            <FolderOpen className="h-4 w-4 text-accent" />
            <h3 className="font-mono text-[11px] font-semibold tracking-widest text-accent uppercase">
              Saved Files
            </h3>
          </div>
          <div className="flex flex-col gap-1.5">
            {/* Invoice file */}
            {stored_files?.saved_files?.map((f) => (
              <p key={f} className="break-all font-mono text-xs text-ink">
                {f}
              </p>
            ))}
            {/* Vehicle photos */}
            {uploadResult?.saved_files?.map((f) => (
              <p key={f} className="break-all font-mono text-xs text-ink">
                {f}
              </p>
            ))}
          </div>
        </div>
      )}

      {/* Apply / Reject */}
      <div className="flex items-center justify-end gap-3 pt-2">
        <button
          type="button"
          onClick={onReject}
          className="flex items-center gap-2 rounded-full border border-rose-300 bg-rose-50 px-6 py-2.5 font-mono text-xs font-semibold tracking-widest text-rose-600 transition hover:bg-rose-100"
        >
          <X className="h-3.5 w-3.5" />
          REJECT
        </button>
        <button
          type="button"
          onClick={onApply}
          className="flex items-center gap-2 rounded-full bg-accent px-6 py-2.5 font-mono text-xs font-semibold tracking-widest text-white transition hover:bg-accent/90"
        >
          <Check className="h-3.5 w-3.5" />
          APPLY
        </button>
      </div>
    </div>
  );
}
