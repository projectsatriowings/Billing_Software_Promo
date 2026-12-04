"use client";

export function TextileFlowMotionSvg() {
  return (
    <div className="w-full rounded-2xl bg-gradient-to-b from-[#FDF8FA] to-[#F9EEF3]/70 border border-[#E9B1C8] p-4 sm:p-6 lg:p-8">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-[#E9B1C8]/70">
        <span className="text-[11.5px] font-bold uppercase tracking-widest text-[#904C6B]">
          Fabric to Finished Sale
        </span>
        <span className="text-[12px] font-semibold text-[#551F3A]">
          Fabric Inward &rarr; Size / Colour Variants &rarr; Stock &rarr; Tailoring / Job Work &rarr; Retail &amp; Wholesale Billing
        </span>
      </div>

      {/* Desktop / Tablet Wide Animated Flow */}
      <svg
        viewBox="0 0 960 230"
        className="w-full h-auto hidden sm:block"
        role="img"
        aria-label="Animated textile workflow: Fabric Inward in metres to Size and Colour Variants, Stock, Tailoring and Job Work, and Retail or Wholesale Billing"
      >
        <defs>
          <linearGradient id="textileFlowGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#E9B1C8" />
            <stop offset="50%" stopColor="#904C6B" />
            <stop offset="100%" stopColor="#371024" />
          </linearGradient>
        </defs>

        {/* Connector Spine */}
        <line
          x1="95"
          y1="98"
          x2="865"
          y2="98"
          stroke="#CC8BA6"
          strokeOpacity="0.4"
          strokeWidth="2"
        />
        <line
          x1="95"
          y1="98"
          x2="865"
          y2="98"
          stroke="url(#textileFlowGrad)"
          strokeWidth="2.5"
          strokeDasharray="10 14"
          className="animate-industry-signal motion-reduce:hidden"
        />

        {/* 1. Fabric Inward (Metres + Shrinkage) */}
        <g transform="translate(24, 30)">
          <rect width="142" height="136" rx="14" fill="#FFFFFF" stroke="#E9B1C8" strokeWidth="1.5" />
          {/* Fabric Roll Silhouette */}
          <ellipse cx="36" cy="44" rx="10" ry="18" fill="#E9B1C8" stroke="#723351" strokeWidth="1.5" />
          <path d="M36 26 H104 A10 18 0 0 1 104 62 H36" fill="#F9EEF3" stroke="#723351" strokeWidth="1.5" />
          {/* Horizontal Measurement Scale */}
          <line x1="26" y1="78" x2="114" y2="78" stroke="#904C6B" strokeWidth="1.5" />
          <rect
            x="28"
            y="72"
            width="16"
            height="12"
            rx="3"
            fill="#371024"
            className="animate-textile-measure motion-reduce:hidden"
          />
          <text x="71" y="106" textAnchor="middle" fill="#371024" fontSize="11.5" fontWeight="700">
            01. Fabric Inward
          </text>
          <text x="71" y="121" textAnchor="middle" fill="#723351" fontSize="9.5">
            Metres &amp; Shrinkage %
          </text>
        </g>

        {/* 2. Size / Colour Variants */}
        <g transform="translate(216, 30)">
          <rect width="142" height="136" rx="14" fill="#FFFFFF" stroke="#E9B1C8" strokeWidth="1.5" />
          {/* Size Matrix Pills S / M / L / XL */}
          {[
            { label: "S", x: 20, fill: "#F9EEF3", text: "#371024" },
            { label: "M", x: 46, fill: "#371024", text: "#FFFFFF" },
            { label: "L", x: 72, fill: "#904C6B", text: "#FFFFFF" },
            { label: "XL", x: 98, fill: "#F9EEF3", text: "#371024" },
          ].map((s) => (
            <g key={s.label}>
              <rect x={s.x} y="22" width="22" height="22" rx="5" fill={s.fill} stroke="#CC8BA6" />
              <text x={s.x + 11} y="37" textAnchor="middle" fill={s.text} fontSize="9.5" fontWeight="700">
                {s.label}
              </text>
            </g>
          ))}
          {/* Colour Swatches */}
          <circle cx="44" cy="66" r="8" fill="#371024" />
          <circle cx="66" cy="66" r="8" fill="#904C6B" />
          <circle cx="88" cy="66" r="8" fill="#CC8BA6" />
          <circle cx="110" cy="66" r="8" fill="#E9B1C8" stroke="#904C6B" />

          <text x="71" y="106" textAnchor="middle" fill="#371024" fontSize="11.5" fontWeight="700">
            02. Variant Matrix
          </text>
          <text x="71" y="121" textAnchor="middle" fill="#723351" fontSize="9.5">
            Size, Colour &amp; Ratio
          </text>
        </g>

        {/* 3. Stock & Garment Rack */}
        <g transform="translate(408, 30)">
          <rect width="142" height="136" rx="14" fill="#FFFFFF" stroke="#E9B1C8" strokeWidth="1.5" />
          {/* Minimal Size-Ratio Stock Bars */}
          <rect x="26" y="24" width="90" height="10" rx="4" fill="#F9EEF3" stroke="#CC8BA6" />
          <rect x="26" y="24" width="58" height="10" rx="4" fill="#904C6B" />
          <rect x="26" y="42" width="90" height="10" rx="4" fill="#F9EEF3" stroke="#CC8BA6" />
          <rect x="26" y="42" width="76" height="10" rx="4" fill="#371024" />
          <rect x="26" y="60" width="90" height="10" rx="4" fill="#F9EEF3" stroke="#CC8BA6" />
          <rect x="26" y="60" width="46" height="10" rx="4" fill="#CC8BA6" />
          <text x="71" y="106" textAnchor="middle" fill="#371024" fontSize="11.5" fontWeight="700">
            03. Textile Stock
          </text>
          <text x="71" y="121" textAnchor="middle" fill="#723351" fontSize="9.5">
            SKU, Barcode &amp; MRP
          </text>
        </g>

        {/* 4. Tailoring & Job Work (Animated Stitching Outline) */}
        <g transform="translate(600, 30)">
          <rect width="142" height="136" rx="14" fill="#FFFFFF" stroke="#E9B1C8" strokeWidth="1.5" />
          {/* Minimalist Garment Outline + Stitching Trace */}
          <path
            d="M46 24 L58 20 Q71 28 84 20 L96 24 L110 42 L96 52 L90 44 V78 H52 V44 L46 52 L32 42 Z"
            fill="#F9EEF3"
            stroke="#CC8BA6"
            strokeWidth="1.5"
          />
          <path
            d="M46 24 L58 20 Q71 28 84 20 L96 24 L110 42 L96 52 L90 44 V78 H52 V44 L46 52 L32 42 Z"
            fill="none"
            stroke="#371024"
            strokeWidth="2"
            strokeLinecap="round"
            className="animate-textile-stitch motion-reduce:hidden"
          />
          <text x="71" y="106" textAnchor="middle" fill="#371024" fontSize="11.5" fontWeight="700">
            04. Tailoring &amp; Job
          </text>
          <text x="71" y="121" textAnchor="middle" fill="#723351" fontSize="9.5">
            Measurements &amp; Orders
          </text>
        </g>

        {/* 5. Retail & Wholesale Billing */}
        <g transform="translate(792, 30)">
          <rect width="142" height="136" rx="14" fill="#371024" stroke="#904C6B" strokeWidth="1.8" />
          {/* Dual Retail + Wholesale Invoice Outlines */}
          <rect x="26" y="22" width="40" height="54" rx="4" fill="#FFFFFF" />
          <rect x="32" y="30" width="24" height="4" rx="1.5" fill="#904C6B" />
          <rect x="32" y="39" width="28" height="3" rx="1.5" fill="#E9B1C8" />
          <rect x="32" y="46" width="20" height="3" rx="1.5" fill="#E9B1C8" />
          <rect x="76" y="22" width="40" height="54" rx="4" fill="#F9EEF3" stroke="#E9B1C8" />
          <rect x="82" y="30" width="24" height="4" rx="1.5" fill="#371024" />
          <rect x="82" y="39" width="28" height="3" rx="1.5" fill="#904C6B" />
          <rect x="82" y="46" width="20" height="3" rx="1.5" fill="#904C6B" />
          <text x="71" y="106" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="700">
            05. Retail &amp; B2B
          </text>
          <text x="71" y="121" textAnchor="middle" fill="#E9B1C8" fontSize="9.5">
            POS, Wholesale &amp; Swaps
          </text>
        </g>
      </svg>

      {/* Mobile Compact Sequence */}
      <div className="sm:hidden grid grid-cols-1 gap-2.5 text-[13px]">
        {[
          { step: "01", title: "Fabric Inward", desc: "Metres, cost/m & shrinkage %" },
          { step: "02", title: "Variant Matrix", desc: "Size, colour & size-ratio allocation" },
          { step: "03", title: "Textile Stock", desc: "SKU, barcode & MRP control" },
          { step: "04", title: "Tailoring & Job Work", desc: "Measurements, due dates & worker jobs" },
          { step: "05", title: "Retail & Wholesale", desc: "Variant POS, B2B invoices & exchanges" },
        ].map((item) => (
          <div
            key={item.step}
            className="flex items-center gap-3 bg-white border border-[#E9B1C8] rounded-xl px-3.5 py-2.5"
          >
            <span className="w-7 h-7 rounded-full bg-[#371024] text-white text-[11px] font-bold flex items-center justify-center shrink-0">
              {item.step}
            </span>
            <div>
              <div className="font-bold text-[#371024]">{item.title}</div>
              <div className="text-[11.5px] text-[#723351]">{item.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
