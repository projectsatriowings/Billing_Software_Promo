"use client";

export function RetailOperationsFlowSvg() {
  return (
    <div className="w-full rounded-2xl bg-white border border-[#E9B1C8] p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-[#E9B1C8]/70">
        <span className="text-[11px] font-bold uppercase tracking-widest text-[#904C6B]">
          Retail Operations Workflow
        </span>
        <span className="text-[12px] font-semibold text-[#551F3A]">
          Supplier &rarr; Purchase &rarr; Stock Update &rarr; Sale &rarr; Return / Exchange
        </span>
      </div>

      <svg
        viewBox="0 0 900 130"
        className="w-full h-auto hidden sm:block"
        role="img"
        aria-label="Retail operations flow from Supplier to Purchase, Stock Update, Sale, and Return or Exchange"
      >
        <line x1="70" y1="54" x2="830" y2="54" stroke="#CC8BA6" strokeOpacity="0.45" strokeWidth="2" />
        <line
          x1="70"
          y1="54"
          x2="830"
          y2="54"
          stroke="#904C6B"
          strokeWidth="2.5"
          strokeDasharray="10 12"
          className="animate-industry-signal motion-reduce:hidden"
        />

        {[
          { x: 70, label: "Supplier" },
          { x: 260, label: "Purchase Invoice" },
          { x: 450, label: "Stock Update" },
          { x: 640, label: "Counter Sale" },
          { x: 830, label: "Return / Exchange" },
        ].map((stage, idx) => (
          <g key={stage.label}>
            <circle
              cx={stage.x}
              cy="54"
              r="20"
              fill={idx === 2 ? "#371024" : "#F9EEF3"}
              stroke="#904C6B"
              strokeWidth="2"
            />
            <text
              x={stage.x}
              y="59"
              textAnchor="middle"
              fill={idx === 2 ? "#FFFFFF" : "#371024"}
              fontSize="11.5"
              fontWeight="800"
            >
              0{idx + 1}
            </text>
            <text x={stage.x} y="102" textAnchor="middle" fill="#371024" fontSize="12" fontWeight="700">
              {stage.label}
            </text>
          </g>
        ))}
      </svg>

      <div className="sm:hidden flex flex-wrap gap-2 text-[12px] font-semibold text-[#371024]">
        {["01 Supplier", "02 Purchase", "03 Stock Update", "04 Sale", "05 Return / Exchange"].map((s) => (
          <span key={s} className="px-2.5 py-1 rounded-md bg-[#FDF8FA] border border-[#E9B1C8]">
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}
