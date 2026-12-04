"use client";

export function QuickCheckoutSvg() {
  return (
    <div className="w-full rounded-2xl bg-[#250918] border border-[#723351] p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-[#723351]">
        <span className="text-[11px] font-bold uppercase tracking-widest text-[#E9B1C8]">
          The Quick Checkout Experience
        </span>
        <span className="text-[12px] font-medium text-[#E9B1C8]/85">
          Scan &rarr; Billing Line &rarr; UPI QR &rarr; Receipt
        </span>
      </div>

      <svg
        viewBox="0 0 880 210"
        className="w-full h-auto hidden sm:block"
        role="img"
        aria-label="Quick checkout sequence: product scan to billing line, UPI QR payment status, and instant receipt"
      >
        <line
          x1="90"
          y1="100"
          x2="790"
          y2="100"
          stroke="#723351"
          strokeWidth="2"
        />
        <line
          x1="90"
          y1="100"
          x2="790"
          y2="100"
          stroke="#E9B1C8"
          strokeWidth="2.5"
          strokeDasharray="10 12"
          className="animate-industry-signal motion-reduce:hidden"
        />

        {[
          { x: 20, num: "01", title: "Rapid Scan", sub: "Barcode Lookup", fill: "#551F3A" },
          { x: 240, num: "02", title: "Billing Line", sub: "Rate & GST Added", fill: "#723351" },
          { x: 460, num: "03", title: "UPI QR Pay", sub: "Cash / UPI / Card", fill: "#904C6B" },
          { x: 680, num: "04", title: "Receipt Ready", sub: "Thermal Printed", fill: "#371024" },
        ].map((card) => (
          <g key={card.num} transform={`translate(${card.x}, 32)`}>
            <rect width="180" height="136" rx="14" fill={card.fill} stroke="#CC8BA6" strokeOpacity="0.65" />
            <text x="20" y="34" fill="#E9B1C8" fontSize="12" fontWeight="800">
              {card.num}
            </text>
            <rect x="20" y="48" width="140" height="8" rx="4" fill="#FFFFFF" fillOpacity="0.88" />
            <rect x="20" y="64" width="100" height="6" rx="3" fill="#E9B1C8" fillOpacity="0.7" />
            <text x="20" y="100" fill="#FFFFFF" fontSize="13.5" fontWeight="700">
              {card.title}
            </text>
            <text x="20" y="118" fill="#E9B1C8" fontSize="10.5">
              {card.sub}
            </text>
          </g>
        ))}
      </svg>

      <div className="sm:hidden space-y-2 text-[12.5px]">
        {["01 · Rapid Barcode Scan", "02 · Instant Billing Line", "03 · Dynamic UPI QR / Cash", "04 · Thermal Receipt Printed"].map((s) => (
          <div key={s} className="bg-[#371024] border border-[#723351] rounded-lg px-3 py-2 font-semibold text-white">
            {s}
          </div>
        ))}
      </div>
    </div>
  );
}
