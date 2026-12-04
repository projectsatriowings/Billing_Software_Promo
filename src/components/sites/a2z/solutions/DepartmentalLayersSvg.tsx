"use client";

export function DepartmentalLayersSvg() {
  return (
    <div className="w-full rounded-2xl bg-[#371024] text-white border border-[#723351] p-4 sm:p-6 lg:p-8">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-[#723351]">
        <span className="text-[11px] font-bold uppercase tracking-widest text-[#E9B1C8]">
          The Multi-Category Universe
        </span>
        <span className="text-[12px] font-medium text-[#E9B1C8]/85">
          Categories &rarr; Central Inventory &rarr; Billing &rarr; Sales Reporting
        </span>
      </div>

      <svg
        viewBox="0 0 900 220"
        className="w-full h-auto hidden sm:block"
        role="img"
        aria-label="Multi-category departmental store animation connecting multiple departments to central inventory, billing, and sales reporting"
      >
        {/* Left: Layered Department Tracks */}
        {[
          { y: 18, label: "Department A — Staples & Pantry", fill: "#551F3A" },
          { y: 68, label: "Department B — Personal & Home Care", fill: "#723351" },
          { y: 118, label: "Department C — Beverages & Snacks", fill: "#904C6B" },
          { y: 168, label: "Department D — General Merchandise", fill: "#551F3A" },
        ].map((dept) => (
          <g key={dept.label}>
            <rect x="20" y={dept.y} width="260" height="36" rx="9" fill={dept.fill} stroke="#CC8BA6" strokeOpacity="0.6" />
            <text x="36" y={dept.y + 22} fill="#FFFFFF" fontSize="11" fontWeight="600">
              {dept.label}
            </text>
            <path
              d={`M 280 ${dept.y + 18} C 340 ${dept.y + 18}, 340 110, 405 110`}
              fill="none"
              stroke="#E9B1C8"
              strokeWidth="1.8"
              strokeDasharray="6 8"
              className="animate-industry-signal motion-reduce:hidden"
            />
          </g>
        ))}

        {/* Center: Central Inventory Hub */}
        <g transform="translate(405, 50)">
          <rect width="170" height="120" rx="16" fill="#FFFFFF" />
          <text x="85" y="34" textAnchor="middle" fill="#904C6B" fontSize="10" fontWeight="700">
            CENTRAL HUB
          </text>
          <text x="85" y="56" textAnchor="middle" fill="#371024" fontSize="13" fontWeight="800">
            Inventory &amp; Stock
          </text>
          <rect x="26" y="72" width="118" height="8" rx="4" fill="#E9B1C8" />
          <rect x="26" y="88" width="90" height="8" rx="4" fill="#904C6B" />
        </g>

        {/* Flow from Inventory to Billing & Sales Reporting */}
        <line
          x1="575"
          y1="82"
          x2="655"
          y2="62"
          stroke="#E9B1C8"
          strokeWidth="2.2"
          strokeDasharray="6 8"
          className="animate-industry-signal motion-reduce:hidden"
        />
        <line
          x1="575"
          y1="138"
          x2="655"
          y2="158"
          stroke="#E9B1C8"
          strokeWidth="2.2"
          strokeDasharray="6 8"
          className="animate-industry-signal motion-reduce:hidden"
        />

        {/* Right Top: Counter Billing */}
        <g transform="translate(655, 22)">
          <rect width="220" height="76" rx="12" fill="#551F3A" stroke="#CC8BA6" />
          <text x="18" y="32" fill="#E9B1C8" fontSize="10" fontWeight="700">
            BARCODE BILLING
          </text>
          <text x="18" y="54" fill="#FFFFFF" fontSize="12.5" fontWeight="700">
            Multi-Category POS Counter
          </text>
        </g>

        {/* Right Bottom: Sales Reporting */}
        <g transform="translate(655, 122)">
          <rect width="220" height="76" rx="12" fill="#551F3A" stroke="#CC8BA6" />
          <text x="18" y="32" fill="#E9B1C8" fontSize="10" fontWeight="700">
            SALES REPORTING
          </text>
          <text x="18" y="54" fill="#FFFFFF" fontSize="12.5" fontWeight="700">
            Category Margins &amp; GST
          </text>
        </g>
      </svg>

      <div className="sm:hidden space-y-2 text-[12.5px]">
        {["Multi-Level Product Categories", "Central Inventory Hub & Shelf Alerts", "Unified Barcode Billing", "Category Sales & Profit Analysis"].map((item, i) => (
          <div key={item} className="flex items-center gap-3 bg-[#551F3A] border border-[#723351] rounded-lg px-3 py-2">
            <span className="font-bold text-[#E9B1C8]">0{i + 1}</span>
            <span className="font-semibold text-white">{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
