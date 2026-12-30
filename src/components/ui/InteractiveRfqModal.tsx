"use client";

import { useState, useCallback } from "react";
import { X, UploadCloud, CheckCircle2, MessageSquare, ArrowRight, ShieldCheck, FileText, Sliders, Loader2 } from "lucide-react";
import { createInquiry } from "@/lib/data/clientStore";
import { uploadInquiryFile, formatFileSize, type UploadedInquiryFile } from "@/lib/inquiryUploads";

interface RfqModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialProduct?: string;
  initialCategory?: string;
}

export default function InteractiveRfqModal({
  isOpen,
  onClose,
  initialProduct = "Custom Apparel / Combat Gear",
  initialCategory = "Custom OEM Manufacturing",
}: RfqModalProps) {
  const [quantity, setQuantity] = useState<number>(100);
  const [fabric, setFabric] = useState<string>("450+ GSM Heavyweight French Terry");
  const [branding, setBranding] = useState<string>("Tajima 3D Puff Embroidery");
  const [productName] = useState<string>(initialProduct);
  const [files, setFiles] = useState<UploadedInquiryFile[]>([]);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const isUploading = files.some((f) => f.status === "uploading");
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [clientName, setClientName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Dynamic Tier Calculation
  const calculateTierPrice = (qty: number) => {
    if (qty < 50) return { unit: 38.0, label: "Sample / Startup Run (30-49 pcs)" };
    if (qty < 200) return { unit: 26.5, label: "Standard MOQ Tier (50-199 pcs)" };
    if (qty < 500) return { unit: 19.0, label: "Volume Batch Tier (200-499 pcs)" };
    if (qty < 1000) return { unit: 14.5, label: "Enterprise Bulk Tier (500-999 pcs)" };
    return { unit: 11.5, label: "Container Direct Tier (1,000+ pcs)" };
  };

  const { unit: unitPrice, label: tierLabel } = calculateTierPrice(quantity);
  const estimatedTotal = (quantity * unitPrice).toFixed(2);

  const resetFields = useCallback(() => {
    setClientName("");
    setCompany("");
    setEmail("");
    setPhone("");
    setNotes("");
    setFiles([]);
    setSubmitError(null);
    setQuantity(100);
    setFabric("450+ GSM Heavyweight French Terry");
    setBranding("Tajima 3D Puff Embroidery");
  }, []);

  const handleClose = () => {
    setIsSuccess(false);
    resetFields();
    onClose();
  };

  if (!isOpen) return null;

  const addFiles = (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    Array.from(fileList).forEach((file) => {
      const id = `${file.name}-${file.size}-${Date.now()}-${Math.random()}`;
      setFiles((prev) => [...prev, { id, name: file.name, size: formatFileSize(file.size), status: "uploading" }]);
      uploadInquiryFile(file)
        .then((path) => setFiles((prev) => prev.map((f) => (f.id === id ? { ...f, status: "done", path } : f))))
        .catch((err: Error) =>
          setFiles((prev) => prev.map((f) => (f.id === id ? { ...f, status: "error", error: err.message } : f)))
        );
    });
  };

  const handleSimulatedDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    addFiles(e.dataTransfer.files);
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    addFiles(e.target.files);
    e.target.value = "";
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isUploading) {
      setSubmitError("Please wait until your files finish uploading.");
      return;
    }
    setIsSubmitting(true);
    setSubmitError(null);
    const doneFiles = files.filter((f) => f.status === "done" && f.path);
    try {
      await createInquiry({
        name: clientName.trim(),
        company: company.trim() || "Private Label Client",
        email: email.trim(),
        phone: phone.trim(),
        country: "Not specified",
        product_category: initialCategory,
        product_name: `${productName} (${fabric} • ${branding})`,
        estimated_quantity: quantity,
        target_delivery_date: null,
        message: `Tech Pack Inquiry: ${quantity} units @ ~$${unitPrice}/pc. Fabric: ${fabric}, Technique: ${branding}. Files attached: ${doneFiles.map((f) => f.name).join(", ") || "None"}. Notes: ${notes || "None"}`,
        tech_pack_url: null,
        reference_files: doneFiles.map((f) => f.name),
      }, "tech_pack_rfq", doneFiles.map((f) => ({ name: f.name, path: f.path as string })));

      // Reset form field values immediately after submission
      resetFields();
      setIsSuccess(true);
    } catch (err) {
      setSubmitError((err as Error)?.message || "Could not send your request. Please try again or use WhatsApp.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const whatsappMessage = encodeURIComponent(
    `Hello Gloves Storm OEM! I would like to request an official quotation:\n\n• Product: ${productName}\n• Order Quantity: ${quantity} units (Tier Est: $${unitPrice}/pc)\n• Fabric: ${fabric}\n• Branding Technique: ${branding}\n• Company: ${company || "Private Label"}\n• Contact Email: ${email}\n\nLooking forward to sampling timelines and tech-pack review.`
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-4 bg-slate-900/40 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-white/95 backdrop-blur-2xl rounded-2xl sm:rounded-3xl border border-white/95 shadow-[0_25px_60px_rgba(15,23,42,0.18)] p-4 sm:p-6 md:p-8 text-slate-900 my-auto max-h-[92vh] overflow-y-auto">
        {/* Header Bar */}
        <div className="flex items-center justify-between pb-3 sm:pb-4 border-b border-line mb-4 sm:mb-6">
          <div className="flex items-center gap-2 sm:gap-2.5">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl sm:rounded-2xl bg-slate-900 flex items-center justify-center text-white shadow-sm shrink-0">
              <Sliders className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </div>
            <div>
              <span className="text-[9px] sm:text-[10px] text-neutral-500 font-medium block">
                Direct Sialkot Factory Pricing
              </span>
              <h2 className="text-lg sm:text-xl md:text-2xl font-bold tracking-[-0.04em] text-ink">
                Interactive RFQ & Tech-Pack
              </h2>
            </div>
          </div>

          <button
            onClick={handleClose}
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-slate-100/80 hover:bg-slate-200 text-slate-600 hover:text-slate-900 flex items-center justify-center transition-colors cursor-pointer shrink-0"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {isSuccess ? (
          <div className="py-12 text-center flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-[#FFB900]/15 border border-[#FFB900]/30 flex items-center justify-center text-black mb-4 animate-in zoom-in duration-300">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-ink tracking-[-0.02em] mb-2">
              Inquiry Dispatched to Factory
            </h3>
            <p className="text-sm text-slate-600 max-w-md leading-relaxed mb-6">
              Our Senior Production Engineer is reviewing your {quantity}-piece batch specifications. You will receive an official PDF tech-pack audit and milestone schedule within 24 hours.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-3">
              <a
                href={`https://wa.me/923417146935?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FFB900] hover:bg-[#E5A700] text-black font-medium text-xs transition-all shadow-sm"
              >
                <MessageSquare className="w-4 h-4 text-black" />
                <span>Forward Spec Sheet via WhatsApp</span>
              </a>

              <button
                onClick={handleClose}
                className="px-6 py-3 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-800 font-medium text-xs transition-all cursor-pointer"
              >
                Close Window
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* 1. Dynamic Quantity Slider with Live Tier Recalculation */}
            <div className="p-3.5 sm:p-5 rounded-2xl bg-white/70 backdrop-blur-md border border-white/90 shadow-sm space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-3">
                <div>
                  <span className="text-[10px] text-slate-500 font-medium block">
                    1. Select Order Volume
                  </span>
                  <div className="flex items-baseline gap-2 mt-0.5">
                    <span className="text-2xl sm:text-3xl font-black text-slate-900 font-mono">
                      {quantity}
                    </span>
                    <span className="text-xs uppercase text-slate-500 font-semibold">
                      Units
                    </span>
                  </div>
                </div>

                <div className="text-left sm:text-right">
                  <span className="text-[10px] font-mono text-neutral-900 font-bold bg-neutral-100 px-2.5 py-1 rounded-full border border-neutral-200 inline-block mb-1">
                    {tierLabel}
                  </span>
                  <div className="text-xs font-mono text-slate-600">
                    Est. Unit: <span className="font-bold text-slate-900">${unitPrice.toFixed(2)}</span>
                    <span className="text-slate-400 mx-1">|</span>
                    Total: <span className="font-bold text-slate-900">${estimatedTotal}</span>
                  </div>
                </div>
              </div>

              {/* Slider Control */}
              <input type="range" aria-label="Order Quantity Slider" min={30}
                max={1500}
                step={10}
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                className="w-full accent-slate-900 cursor-pointer h-2 bg-slate-200 rounded-lg"
              />

              <div className="flex justify-between text-[9px] sm:text-[10px] font-mono text-slate-400 flex-wrap gap-1">
                <span>30 pcs (MOQ)</span>
                <span>250 pcs</span>
                <span>500 pcs</span>
                <span>1,000+ pcs</span>
              </div>
            </div>

            {/* 2. Fabric & Branding Dropdowns */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="rfq-fabric-select" className="text-[10px] font-mono uppercase tracking-wider text-slate-600 font-bold block mb-1.5">Fabric Weight & Material</label>
                <select id="rfq-fabric-select" aria-label="Fabric Weight & Material" value={fabric}
                  onChange={(e) => setFabric(e.target.value)}
                  className="w-full bg-white/80 border border-slate-200/90 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 font-medium outline-none focus:border-slate-900 transition-all shadow-xs"
                >
                  <option value="450+ GSM Heavyweight French Terry">450+ GSM Heavyweight French Terry</option>
                  <option value="360 GSM Combed Cotton Fleece">360 GSM Combed Cotton Fleece</option>
                  <option value="1.2mm AAA Full-Grain Cowhide Leather">1.2mm AAA Full-Grain Cowhide Leather</option>
                  <option value="280 GSM Interlock Poly (Kiian Sublimation)">280 GSM Interlock Poly (Kiian Sublimation)</option>
                  <option value="4-Way Stretch Compression Lycra">4-Way Stretch Compression Lycra</option>
                  <option value="UPF 50+ Quick-Dry Microfiber">UPF 50+ Quick-Dry Microfiber</option>
                  <option value="Waterproof Ripstop & Cordura Nylon">Waterproof Ripstop & Cordura Nylon</option>
                </select>
              </div>

              <div>
                <label htmlFor="rfq-branding-select" className="text-[10px] font-mono uppercase tracking-wider text-slate-600 font-bold block mb-1.5">Custom Branding Technique</label>
                <select id="rfq-branding-select" aria-label="Custom Branding Technique" value={branding}
                  onChange={(e) => setBranding(e.target.value)}
                  className="w-full bg-white/80 border border-slate-200/90 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 font-medium outline-none focus:border-slate-900 transition-all shadow-xs"
                >
                  <option value="Tajima 3D High-Density Puff Embroidery">Tajima 3D High-Density Puff Embroidery</option>
                  <option value="Italian Kiian Digital Dye Sublimation">Italian Kiian Digital Dye Sublimation</option>
                  <option value="High-Density Silicone Heat Transfer">High-Density Silicone Heat Transfer</option>
                  <option value="Carousel Automatic Screen Printing">Carousel Automatic Screen Printing</option>
                  <option value="Embossed / Debossed Leather Stamping">Embossed / Debossed Leather Stamping</option>
                  <option value="Direct-To-Film (DTF) Industrial Heat Press">Direct-To-Film (DTF) Industrial Heat Press</option>
                </select>
              </div>
            </div>

            {/* 3. Drag-and-Drop Tech-Pack Upload Zone */}
            <div>
              <label className="text-[10px] font-mono uppercase tracking-wider text-slate-600 font-bold block mb-1.5">
                Upload Tech-Pack / CAD / Artwork (Optional)
              </label>

              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleSimulatedDrop}
                className={`relative rounded-2xl border-2 border-dashed p-5 text-center transition-all cursor-pointer ${
                  isDragging
                    ? "border-slate-900 bg-slate-100/80"
                    : "border-slate-200 hover:border-slate-400 bg-slate-50/60"
                }`}
              >
                <input
                  type="file"
                  multiple
                  onChange={handleFileInput}
                  className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                  accept=".pdf,.ai,.eps,.psd,.svg,.png,.jpg,.jpeg,.webp,.zip"
                />

                <UploadCloud className="w-7 h-7 mx-auto text-slate-400 mb-2" />
                <p className="text-xs font-bold text-slate-800">
                  Drag and drop files here, or <span className="underline text-slate-900">browse computer</span>
                </p>
                <p className="text-[10px] text-slate-500 mt-1">
                  Supports PDF Tech Packs, Illustrator (.AI), Photoshop (.PSD), PNG or ZIP archives
                </p>
              </div>

              {/* Uploaded File Chips */}
              {files.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-2.5">
                  {files.map((file) => (
                    <div
                      key={file.id}
                      title={file.status === "error" ? file.error : file.name}
                      className={`inline-flex items-center gap-1.5 border px-2.5 py-1 rounded-lg text-[11px] font-mono shadow-2xs ${file.status === "error" ? "bg-red-50 border-red-200 text-red-700" : "bg-white border-slate-200 text-slate-700"}`}
                    >
                      {file.status === "uploading" ? (
                        <Loader2 className="w-3 h-3 text-slate-400 animate-spin" />
                      ) : file.status === "done" ? (
                        <CheckCircle2 className="w-3 h-3 text-green-600" />
                      ) : (
                        <FileText className="w-3 h-3 text-red-500" />
                      )}
                      <span className="truncate max-w-[150px]">{file.name}</span>
                      {file.status === "error" && <span>(failed)</span>}
                      <button
                        type="button"
                        aria-label={`Remove ${file.name}`}
                        onClick={() => setFiles((prev) => prev.filter((f) => f.id !== file.id))}
                        className="text-slate-400 hover:text-slate-700 ml-1"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* 4. Buyer Contact Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              <div>
                <input type="text" required aria-label="Your Name" placeholder="Your Name *"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="w-full bg-white/80 border border-slate-200/90 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 placeholder:text-slate-400 outline-none focus:border-slate-900 transition-all shadow-xs"
                />
              </div>

              <div>
                <input type="text" aria-label="Brand or Company Name" placeholder="Brand / Company Name"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="w-full bg-white/80 border border-slate-200/90 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 placeholder:text-slate-400 outline-none focus:border-slate-900 transition-all shadow-xs"
                />
              </div>

              <div>
                <input type="email" required aria-label="Corporate Work Email" placeholder="Corporate Work Email *"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white/80 border border-slate-200/90 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 placeholder:text-slate-400 outline-none focus:border-slate-900 transition-all shadow-xs"
                />
              </div>

              <div>
                <input type="tel" aria-label="WhatsApp or Phone number" placeholder="WhatsApp / Phone (for fast quotes)"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-white/80 border border-slate-200/90 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 placeholder:text-slate-400 outline-none focus:border-slate-900 transition-all shadow-xs"
                />
              </div>
            </div>

            {/* Additional Project Specs / Sizing Notes */}
            <div>
              <textarea rows={2} aria-label="Additional Project Specifications" placeholder="Specific dimensions, pantone codes, oz weight calibrations, or custom trims..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full bg-white/80 border border-slate-200/90 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 placeholder:text-slate-400 outline-none focus:border-slate-900 transition-all shadow-xs resize-none"
              />
            </div>

            {submitError && (
              <div role="alert" className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700">
                {submitError}
              </div>
            )}

            {/* Submission Actions */}
            <div className="pt-4 border-t border-slate-200/80 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 sm:gap-3">
              <button
                type="submit"
                disabled={isSubmitting || isUploading}
                className="w-full sm:flex-1 py-3 px-4 sm:px-6 rounded-full bg-[#FFB900] hover:bg-[#E5A700] text-black font-medium text-xs transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 text-center"
              >
                <span className="truncate">{isSubmitting ? "Submitting..." : isUploading ? "Uploading files..." : "Submit Tech-Pack & Lock Price"}</span>
                <ArrowRight className="w-4 h-4 text-black shrink-0" />
              </button>

              <a
                href={`https://wa.me/923417146935?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto py-3 px-4 sm:px-5 rounded-full border border-black bg-black hover:bg-neutral-800 text-white font-medium text-xs transition-all flex items-center justify-center gap-1.5 shadow-xs shrink-0"
              >
                <MessageSquare className="w-4 h-4 text-white" />
                <span>WhatsApp Quote</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[10px] font-mono text-slate-400 text-center">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-slate-700" />
                <span>NDA Protected</span>
              </span>
              <span>•</span>
              <span>5–7 Day Sample Guarantee</span>
              <span>•</span>
              <span>Direct Mill Pricing</span>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
