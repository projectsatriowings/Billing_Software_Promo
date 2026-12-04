"use client";

export function CommandCentreSvg() {
  return (
    <div className="w-full rounded-2xl bg-[#FDF8FA] border border-[#E9B1C8] p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-[#E9B1C8]/70">
        <span className="text-[11px] font-bold uppercase tracking-widest text-[#904C6B]">
          POS Command Cycle
        </span>
        <span className="text-[12px] font-semibold text-[#551F3A]">
          Product Select &rarr; Cart Add &rarr; Barcode Scan &rarr; Payment Mode &rarr; Invoice Printed
        </span>
      </div>

      <svg
        viewBox="0 0 880 120"
        className="w-full h-auto hidden sm:block"
        role="img"
        aria-label="Retail POS counter cycle: product selection, cart addition, barcode scan, payment selection, and invoice completion"
      >
        <line x1="80" y1="54" x2="800" y2="54" stroke="#CC8BA6" strokeOpacity="0.45" strokeWidth="2" />
        <line
          x1="80"
          y1="54"
          x2="800"
          y2="54"
          stroke="#904C6B"
          strokeWidth="2.5"
          strokeDasharray="8 10"
          className="animate-industry-signal motion-reduce:hidden"
        />

        {[
          { cx: 80, label: "Product Select" },
          { cx: 260, label: "Cart Line Added" },
          { cx: 440, label: "Barcode Scan" },
          { cx: 620, label: "Cash / UPI / Card" },
          { cx: 800, label: "Invoice Printed" },
        ].map((node, idx) => (
          <g key={node.label}>
            <circle
              cx={node.cx}
              cy="54"
              r="18"
              fill={idx === 2 || idx === 4 ? "#371024" : "#FFFFFF"}
              stroke="#904C6B"
              strokeWidth="2"
            />
            <text
              x={node.cx}
              y="58"
              textAnchor="middle"
              fill={idx === 2 || idx === 4 ? "#FFFFFF" : "#371024"}
              fontSize="11"
              fontWeight="800"
            >
              0{idx + 1}
            </text>
            <text x={node.cx} y="96" textAnchor="middle" fill="#371024" fontSize="11.5" fontWeight="700">
              {node.label}
            </text>
          </g>
        ))}
      </svg>

      <div className="sm:hidden flex flex-wrap gap-2 text-[11.5px] font-semibold text-[#371024]">
        {["01 Product", "02 Cart", "03 Scan", "04 Payment", "05 Invoice"].map((step) => (
          <span key={step} className="px-2.5 py-1 rounded-md bg-white border border-[#E9B1C8]">
            {step}
          </span>
        ))}
      </div>
    </div>
  );
}
