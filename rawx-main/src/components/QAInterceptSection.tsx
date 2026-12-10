import { QAMetric, QANode } from '../types/rawx';

interface QAInterceptSectionProps {
  metrics: QAMetric[];
  nodes: QANode[];
  syncSource: 'NEXOS_LIVE' | 'LOCAL_SNAPSHOT';
  syncedAt: string;
}

export function QAInterceptSection({
  metrics,
  nodes,
  syncSource,
  syncedAt,
}: QAInterceptSectionProps) {
  return (
    <section id="qa-protocol" className="border-b border-[#242424] bg-[#0a0a0a]">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 border-b border-[#242424] pb-8 items-end">
          <div className="lg:col-span-7">
            <p className="font-mono-hud text-[11px] tracking-[0.22em] text-[#e11d48]">
              PHYSICAL QA INTERCEPT · 3-NODE PROTOCOL
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-5xl font-extrabold uppercase leading-[0.95] text-[#f4f4f4]">
              PHYSICAL QA INTERCEPT
            </h2>
          </div>
          <div className="lg:col-span-5 flex flex-col gap-2">
            <p className="text-xs sm:text-sm text-[#a1a7b3] leading-relaxed">
              Every RAWx production run at HANDS & HEAD passes three physical floor intercepts before sealing. Tolerances are published, audited in real time, and logged to NexOS.
            </p>
            <p className="font-mono-hud text-[10px] tracking-[0.16em] text-[#eab308]">
              FEED: {syncSource === 'NEXOS_LIVE' ? 'NEXOS LIVE TELEMETRY' : 'DHAKA FLOOR SNAPSHOT'} · {syncedAt.slice(0, 19).replace('T', ' ')} UTC
            </p>
          </div>
        </div>

        {/* Radar + 4 Metrics Panel */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 border border-[#242424] bg-[#111316]">
          {/* Visual Radar */}
          <div className="lg:col-span-4 flex flex-col items-center justify-center border-b lg:border-b-0 lg:border-r border-[#242424] p-8 bg-[#0a0a0a]">
            <svg
              viewBox="0 0 240 240"
              className="h-52 w-52"
              role="img"
              aria-label="Physical QA Intercept Radar"
            >
              <circle cx="120" cy="120" r="108" fill="none" stroke="#242424" strokeWidth="1" />
              <circle cx="120" cy="120" r="74" fill="none" stroke="#242424" strokeWidth="1" />
              <circle cx="120" cy="120" r="40" fill="none" stroke="#242424" strokeWidth="1" />
              <line x1="120" y1="8" x2="120" y2="232" stroke="#1f2937" strokeWidth="1" />
              <line x1="8" y1="120" x2="232" y2="120" stroke="#1f2937" strokeWidth="1" />

              <g className="animate-radar-sweep">
                <path
                  d="M120 120 L120 12 A108 108 0 0 1 196 44 Z"
                  fill="rgba(225, 29, 72, 0.16)"
                />
                <line
                  x1="120"
                  y1="120"
                  x2="120"
                  y2="12"
                  stroke="#e11d48"
                  strokeWidth="2"
                />
              </g>

              <circle cx="120" cy="120" r="4" fill="#eab308" />
              <circle cx="164" cy="72" r="4" fill="#ccff00" />
              <circle cx="76" cy="158" r="3.5" fill="#e11d48" />
              <circle cx="152" cy="168" r="3.5" fill="#eab308" />
            </svg>
            <span className="mt-4 font-mono-hud text-[11px] tracking-[0.18em] text-[#eab308]">
              NODE 1–2–3 SWEEP ACTIVE
            </span>
          </div>

          {/* 2x2 Metrics Grid */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2">
            {metrics.map((metric, idx) => (
              <div
                key={metric.id}
                className={`flex flex-col justify-between p-6 border-[#242424] ${
                  idx % 2 === 0 ? 'sm:border-r' : ''
                } ${idx < 2 ? 'border-b' : 'border-b sm:border-b-0'}`}
              >
                <div>
                  <span className="font-mono-hud text-[11px] tracking-[0.18em] text-[#8a8f98] uppercase">
                    {metric.label}
                  </span>
                  <div className="mt-2 font-display text-4xl sm:text-5xl font-extrabold text-[#f4f4f4] tabular-nums">
                    {metric.value}
                  </div>
                  <p className="mt-1.5 font-mono-hud text-xs text-[#9ca3af]">
                    {metric.subtext}
                  </p>
                </div>

                <div className="mt-6 h-1.5 w-full bg-[#242424] overflow-hidden">
                  <div
                    className="h-full transition-all duration-700"
                    style={{
                      width: `${metric.fillPercent}%`,
                      backgroundColor: metric.tone === 'ok' ? '#ccff00' : '#eab308',
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3-Node Floor Breakdown */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
          {nodes.map((node) => (
            <div
              key={node.number}
              className="border border-[#242424] bg-[#111316] p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#242424] pb-3">
                  <span className="font-mono-hud text-[11px] tracking-[0.18em] text-[#e11d48]">
                    {node.tag}
                  </span>
                  <span className="font-mono-hud text-xs text-[#8a8f98] tabular-nums">
                    {node.number} / 03
                  </span>
                </div>
                <h3 className="mt-4 font-display text-xl font-bold uppercase tracking-wide text-[#f4f4f4]">
                  {node.title}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {node.checkpoints.map((cp) => (
                    <li
                      key={cp}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-[#a1a7b3]"
                    >
                      <span className="font-mono-hud text-[#eab308] shrink-0">›</span>
                      <span>{cp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
