"use client";

export function CashierShiftTimelineSvg() {
  return (
    <div className="w-full rounded-2xl bg-[#371024] text-white border border-[#723351] p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-[#723351]">
        <span className="text-[11px] font-bold uppercase tracking-widest text-[#E9B1C8]">
          Counter Shift Timeline
        </span>
        <span className="text-[12px] font-medium text-[#E9B1C8]/85">
          Opening Float &rarr; Counter Billing &rarr; Cash Drawer Log &rarr; Day Closing
        </span>
      </div>

      <svg
        viewBox="0 0 860 120"
        className="w-full h-auto hidden sm:block"
        role="img"
        aria-label="Cashier shift timeline from shift opening float to active counter billing, cash drawer log, and day closing"
      >
        <line x1="80" y1="48" x2="780" y2="48" stroke="#723351" strokeWidth="2" />
        <line
          x1="80"
          y1="48"
          x2="780"
          y2="48"
          stroke="#E9B1C8"
          strokeWidth="2.5"
          strokeDasharray="8 12"
          className="animate-industry-signal motion-reduce:hidden"
        />

        {[
          { x: 80, title: "01. Shift Opening", sub: "Opening Cash Float" },
          { x: 313, title: "02. Counter Billing", sub: "Cash, UPI & Card" },
          { x: 546, title: "03. Drawer Records", sub: "Cash In / Out & Refunds" },
          { x: 780, title: "04. Day Closing", sub: "Shift Report & Match" },
        ].map((item, idx) => (
          <g key={item.title}>
            <circle
              cx={item.x}
              cy="48"
              r="16"
              fill={idx === 3 ? "#904C6B" : "#551F3A"}
              stroke="#E9B1C8"
              strokeWidth="2"
            />
            <text x={item.x} y="52" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="800">
              0{idx + 1}
            </text>
            <text x={item.x} y="88" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="700">
              {item.title}
            </text>
            <text x={item.x} y="104" textAnchor="middle" fill="#E9B1C8" fontSize="9.5">
              {item.sub}
            </text>
          </g>
        ))}
      </svg>

      <div className="sm:hidden space-y-2 text-[12.5px]">
        {["01. Opening Cash Float", "02. Active Counter Billing", "03. Cash Drawer In/Out Logs", "04. Shift Report & Day Closing"].map((s) => (
          <div key={s} className="bg-[#551F3A] border border-[#723351] rounded-lg px-3 py-2 font-semibold">
            {s}
          </div>
        ))}
      </div>
    </div>
  );
}
