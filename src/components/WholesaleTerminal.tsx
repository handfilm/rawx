import { useState } from 'react';
import { ArrowRight, CheckCircle2, Package, Trash2 } from 'lucide-react';
import { LookbookFrame, WholesaleInquiryPayload } from '../types/rawx';
import { emitNexosEvent } from '../services/nexosEdgeSync';

interface WholesaleTerminalProps {
  pinnedFrames: LookbookFrame[];
  onUnpinFrame: (frameId: string) => void;
}

export function WholesaleTerminal({
  pinnedFrames,
  onUnpinFrame,
}: WholesaleTerminalProps) {
  const [requestType, setRequestType] = useState<'B2B_PORTAL' | 'SAMPLE_PACK'>('B2B_PORTAL');
  const [companyName, setCompanyName] = useState('');
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [targetVertical, setTargetVertical] = useState('01 BODYSUITS & SETS');
  const [estimatedVolume, setEstimatedVolume] = useState('300–1,000 PCS');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<{ eventId: string; type: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!companyName.trim() || !email.trim()) return;
    setSubmitting(true);

    const payload: WholesaleInquiryPayload = {
      companyName: companyName.trim(),
      contactName: contactName.trim(),
      email: email.trim(),
      whatsapp: whatsapp.trim(),
      requestType,
      targetVertical,
      estimatedVolume,
      notes: notes.trim(),
      pinnedFrameIds: pinnedFrames.map((f) => f.id),
    };

    const eventType =
      requestType === 'SAMPLE_PACK' ? 'SAMPLE_PACK_REQUEST' : 'WHOLESALE_INQUIRY';
    const result = await emitNexosEvent(eventType, { ...payload });

    setSubmitting(false);
    setReceipt({
      eventId: result.eventId,
      type: requestType === 'SAMPLE_PACK' ? 'SAMPLE PACK DISPATCH' : 'B2B PORTAL QUOTE',
    });
    setNotes('');
  };

  return (
    <section id="wholesale-terminal" className="border-b border-[#242424] bg-[#111316]">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Procurement Brief & Pinned Lookbook Board */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="border border-[#242424] bg-[#0a0a0a] p-6 sm:p-8">
              <p className="font-mono-hud text-[11px] tracking-[0.22em] text-[#e11d48]">
                HANDS & HEAD DIRECT B2B DESK
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-5xl font-extrabold uppercase leading-[0.95] text-[#f4f4f4]">
                WHOLESALE PROCUREMENT TERMINAL
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#a1a7b3]">
                Direct factory allocation without middlemen or broker layers. Submit a custom cut sheet, lock wholesale MOQs, or dispatch a physical fabric & hardware sample pack directly through NexOS.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3 border-t border-[#242424] pt-5 font-mono-hud text-xs">
                <div className="flex items-center justify-between border-b border-[#242424] pb-2">
                  <span className="text-[#8a8f98]">ORIGIN</span>
                  <span className="text-[#f4f4f4] font-bold">DHAKA, BD</span>
                </div>
                <div className="flex items-center justify-between border-b border-[#242424] pb-2">
                  <span className="text-[#8a8f98]">LEAD TIME</span>
                  <span className="text-[#eab308] font-bold">QUOTED ON REQUEST</span>
                </div>
                <div className="flex items-center justify-between border-b border-[#242424] pb-2">
                  <span className="text-[#8a8f98]">MOQ</span>
                  <span className="text-[#f4f4f4] font-bold">PER STYLE</span>
                </div>
                <p className="pt-1 text-[#ccff00] leading-relaxed">
                  &ldquo;Ready to produce 1,000 meters of any fabric in 3 days&rdquo;
                </p>
              </div>
            </div>

            {/* Pinned Lookbook Board Preview */}
            <div className="border border-[#242424] bg-[#0a0a0a] p-6">
              <div className="flex items-center justify-between border-b border-[#242424] pb-3">
                <span className="font-mono-hud text-xs tracking-[0.16em] text-[#f4f4f4]">
                  BOARD PINNED [{pinnedFrames.length}]
                </span>
                <span className="font-mono-hud text-[10px] tracking-[0.14em] text-[#8a8f98]">
                  ATTACHED TO QUOTE
                </span>
              </div>

              {pinnedFrames.length === 0 ? (
                <p className="mt-4 font-mono-hud text-xs text-[#8a8f98]">
                  Pin any lookbook frame above using the heart icon to attach visual references to your wholesale inquiry.
                </p>
              ) : (
                <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {pinnedFrames.map((frame) => (
                    <div
                      key={frame.id}
                      className="relative border border-[#242424] bg-[#111316]"
                    >
                      <img
                        src={frame.image}
                        alt={frame.title}
                        referrerPolicy="no-referrer"
                        className="aspect-square w-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => onUnpinFrame(frame.id)}
                        className="absolute top-1.5 right-1.5 border border-[#242424] bg-[#0a0a0a]/90 p-1 text-[#f4f4f4] hover:text-[#e11d48] cursor-pointer"
                        aria-label={`Remove ${frame.code} from board`}
                      >
                        <Trash2 className="h-3 w-3" />
                      </button>
                      <div className="p-1.5 font-mono-hud text-[10px] text-[#eab308] truncate">
                        {frame.code}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right: Interactive B2B Inquiry & Sample Pack Form */}
          <div className="lg:col-span-7 border border-[#242424] bg-[#0a0a0a] p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#242424] pb-5">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setRequestType('B2B_PORTAL')}
                  className={`border px-4 py-2.5 font-mono-hud text-xs font-bold tracking-[0.14em] transition-colors cursor-pointer whitespace-nowrap ${
                    requestType === 'B2B_PORTAL'
                      ? 'border-[#e11d48] bg-[#e11d48] text-white'
                      : 'border-[#242424] bg-[#111316] text-[#9ca3af] hover:text-[#f4f4f4]'
                  }`}
                >
                  INITIATE B2B PORTAL
                </button>
                <button
                  type="button"
                  onClick={() => setRequestType('SAMPLE_PACK')}
                  className={`inline-flex items-center gap-2 border px-4 py-2.5 font-mono-hud text-xs font-bold tracking-[0.14em] transition-colors cursor-pointer whitespace-nowrap ${
                    requestType === 'SAMPLE_PACK'
                      ? 'border-[#eab308] bg-[#eab308] text-[#0a0a0a]'
                      : 'border-[#242424] bg-[#111316] text-[#9ca3af] hover:text-[#f4f4f4]'
                  }`}
                >
                  <Package className="h-3.5 w-3.5" />
                  <span>REQUEST SAMPLE PACK</span>
                </button>
              </div>
              <span className="font-mono-hud text-[10px] tracking-[0.16em] text-[#8a8f98]">
                NEXOS EDGE INGESTION
              </span>
            </div>

            {receipt && (
              <div className="mt-6 border border-[#ccff00] bg-[#111316] p-4">
                <div className="flex items-center gap-2 font-mono-hud text-xs font-bold text-[#ccff00]">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>{receipt.type} LOGGED TO NEXOS</span>
                </div>
                <p className="mt-1 font-mono-hud text-xs text-[#d1d5db]">
                  Reference ID: {receipt.eventId} · Channel: RAWx · HANDS & HEAD Dhaka Desk will respond within 12 hours.
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="font-mono-hud text-[10px] tracking-[0.16em] text-[#8a8f98]">
                  BRAND / BUYER ORGANIZATION *
                </span>
                <input
                  type="text"
                  required
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="Studio / Label Name"
                  className="border border-[#242424] bg-[#111316] px-3.5 py-2.5 text-sm text-[#f4f4f4] focus:border-[#e11d48] focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-mono-hud text-[10px] tracking-[0.16em] text-[#8a8f98]">
                  CONTACT NAME
                </span>
                <input
                  type="text"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  placeholder="Procurement Lead"
                  className="border border-[#242424] bg-[#111316] px-3.5 py-2.5 text-sm text-[#f4f4f4] focus:border-[#e11d48] focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-mono-hud text-[10px] tracking-[0.16em] text-[#8a8f98]">
                  BUSINESS EMAIL *
                </span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="sourcing@label.com"
                  className="border border-[#242424] bg-[#111316] px-3.5 py-2.5 text-sm text-[#f4f4f4] focus:border-[#e11d48] focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-mono-hud text-[10px] tracking-[0.16em] text-[#8a8f98]">
                  WHATSAPP / DIRECT LINE
                </span>
                <input
                  type="text"
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  placeholder="+880 / +1 ..."
                  className="border border-[#242424] bg-[#111316] px-3.5 py-2.5 text-sm text-[#f4f4f4] focus:border-[#e11d48] focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-mono-hud text-[10px] tracking-[0.16em] text-[#8a8f98]">
                  TARGET VERTICAL
                </span>
                <select
                  value={targetVertical}
                  onChange={(e) => setTargetVertical(e.target.value)}
                  className="border border-[#242424] bg-[#111316] px-3.5 py-2.5 text-sm text-[#f4f4f4] focus:border-[#e11d48] focus:outline-none"
                >
                  <option>01 BODYSUITS & SETS</option>
                  <option>03 ESSENTIALS & MODAL</option>
                  <option>04 ACTIVEWEAR COMPRESSION</option>
                  <option>05 HARNESS & BRASS HARDWARE</option>
                  <option>06 STREETWEAR (450 GSM)</option>
                  <option>07–08 LEATHER, SANDALS & 316L STEEL</option>
                </select>
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-mono-hud text-[10px] tracking-[0.16em] text-[#8a8f98]">
                  ESTIMATED RUN VOLUME
                </span>
                <select
                  value={estimatedVolume}
                  onChange={(e) => setEstimatedVolume(e.target.value)}
                  className="border border-[#242424] bg-[#111316] px-3.5 py-2.5 text-sm text-[#f4f4f4] focus:border-[#e11d48] focus:outline-none"
                >
                  <option>150–300 PCS (PILOT)</option>
                  <option>300–1,000 PCS</option>
                  <option>1,000–5,000 PCS</option>
                  <option>5,000+ PCS (FULL LINE)</option>
                </select>
              </label>

              <label className="sm:col-span-2 flex flex-col gap-1.5">
                <span className="font-mono-hud text-[10px] tracking-[0.16em] text-[#8a8f98]">
                  SPEC SHEET / FABRIC WEIGHT / CUSTOM HARDWARE NOTES
                </span>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Specify GSM, colorways, 316L/brass finishes, or delivery destination..."
                  className="border border-[#242424] bg-[#111316] px-3.5 py-2.5 text-sm text-[#f4f4f4] focus:border-[#e11d48] focus:outline-none"
                />
              </label>

              <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-4 pt-2">
                <span className="font-mono-hud text-[11px] text-[#8a8f98] tabular-nums">
                  {pinnedFrames.length} PINNED FRAMES INCLUDED
                </span>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-3 bg-[#e11d48] px-6 py-3.5 font-mono-hud text-xs font-bold tracking-[0.16em] text-white hover:bg-[#be123c] disabled:opacity-50 transition-colors cursor-pointer"
                >
                  <span>
                    {submitting
                      ? 'DISPATCHING TO NEXOS...'
                      : requestType === 'SAMPLE_PACK'
                      ? 'DISPATCH SAMPLE PACK REQUEST'
                      : 'SUBMIT WHOLESALE QUOTE'}
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
