"use client";

export function RetailCatalogueMotionSvg() {
  return (
    <div className="w-full rounded-2xl bg-[#FDF8FA] border border-[#E9B1C8] p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-3 border-b border-[#E9B1C8]/70">
        <span className="text-[11px] font-bold uppercase tracking-widest text-[#904C6B]">
          Product Catalogue in Motion
        </span>
        <span className="text-[11.5px] font-semibold text-[#551F3A]">
          Product &rarr; Barcode &amp; Price &rarr; Stock Record
        </span>
      </div>

      <svg
        viewBox="0 0 640 130"
        className="w-full h-auto hidden sm:block"
        role="img"
        aria-label="Product enters catalogue, receives barcode and price tag, and connects to inventory record"
      >
        <line
          x1="95"
          y1="62"
          x2="545"
          y2="62"
          stroke="#CC8BA6"
          strokeOpacity="0.45"
          strokeWidth="2"
        />
        <line
          x1="95"
          y1="62"
          x2="545"
          y2="62"
          stroke="#904C6B"
          strokeWidth="2.4"
          strokeDasharray="8 10"
          className="animate-industry-signal motion-reduce:hidden"
        />

        {/* Step 1: Product */}
        <g transform="translate(20, 18)">
          <rect width="150" height="88" rx="12" fill="#FFFFFF" stroke="#E9B1C8" strokeWidth="1.5" />
          <rect x="20" y="18" width="28" height="28" rx="6" fill="#F9EEF3" stroke="#904C6B" />
          <rect x="58" y="22" width="70" height="6" rx="3" fill="#371024" />
          <rect x="58" y="34" width="48" height="5" rx="2.5" fill="#CC8BA6" />
          <text x="75" y="72" textAnchor="middle" fill="#371024" fontSize="10.5" fontWeight="700">
            Category &amp; Item
          </text>
        </g>

        {/* Step 2: Barcode & Price */}
        <g transform="translate(245, 18)">
          <rect width="150" height="88" rx="12" fill="#371024" />
          <g fill="#FFFFFF" transform="translate(36, 18)">
            <rect x="0" width="2" height="22" />
            <rect x="5" width="4" height="22" />
            <rect x="12" width="2" height="22" />
            <rect x="17" width="3" height="22" />
            <rect x="23" width="2" height="22" />
            <rect x="28" width="4" height="22" />
            <rect x="35" width="2" height="22" />
            <rect x="40" width="3" height="22" />
          </g>
          <line
            x1="28"
            y1="16"
            x2="122"
            y2="16"
            stroke="#E9B1C8"
            strokeWidth="2"
            className="animate-retail-scan motion-reduce:hidden"
          />
          <text x="75" y="72" textAnchor="middle" fill="#E9B1C8" fontSize="10.5" fontWeight="700">
            Barcode &amp; Price Label
          </text>
        </g>

        {/* Step 3: Inventory Record */}
        <g transform="translate(470, 18)">
          <rect width="150" height="88" rx="12" fill="#FFFFFF" stroke="#904C6B" strokeWidth="1.5" />
          <rect x="22" y="20" width="106" height="8" rx="4" fill="#371024" />
          <rect x="22" y="34" width="84" height="8" rx="4" fill="#904C6B" />
          <text x="75" y="72" textAnchor="middle" fill="#371024" fontSize="10.5" fontWeight="700">
            Stock &amp; Low-Stock Alert
          </text>
        </g>
      </svg>

      <div className="sm:hidden space-y-2 text-[12px] font-semibold text-[#371024]">
        <div>01. Item Assigned to Category &rarr; 02. Barcode &amp; Price &rarr; 03. Stock Balance</div>
      </div>
    </div>
  );
}
