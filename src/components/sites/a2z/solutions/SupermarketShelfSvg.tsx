"use client";

export function SupermarketShelfSvg() {
  return (
    <div className="w-full max-w-[820px] mx-auto rounded-2xl bg-[#FDF8FA] border border-[#E9B1C8] p-3 sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2.5 border-b border-[#E9B1C8]/70">
        <span className="text-[10.5px] font-bold uppercase tracking-widest text-[#904C6B]">
          The Living Supermarket
        </span>
        <span className="text-[11px] font-semibold text-[#551F3A]">
          Shelf &rarr; Scan &rarr; Checkout &rarr; Payment &rarr; Stock Update
        </span>
      </div>

      <svg
        viewBox="0 0 880 230"
        className="w-full max-w-[740px] mx-auto h-auto hidden sm:block"
        role="img"
        aria-label="Supermarket shelf to checkout animation: organised shelf items scanned into checkout, payment confirmed, and shelf inventory updated"
      >
        <defs>
          <linearGradient id="shelfBeam" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#E9B1C8" />
            <stop offset="50%" stopColor="#904C6B" />
            <stop offset="100%" stopColor="#371024" />
          </linearGradient>
        </defs>

        {/* Left: Organised Product Shelf */}
        <g transform="translate(20, 20)">
          <rect width="230" height="190" rx="14" fill="#FFFFFF" stroke="#E9B1C8" strokeWidth="1.5" />
          {/* Shelf 1 */}
          <line x1="18" y1="78" x2="212" y2="78" stroke="#CC8BA6" strokeWidth="2" />
          <rect x="28" y="34" width="32" height="44" rx="5" fill="#F9EEF3" stroke="#904C6B" strokeWidth="1.4" />
          <rect x="70" y="28" width="36" height="50" rx="5" fill="#371024" />
          <rect x="116" y="38" width="32" height="40" rx="5" fill="#E9B1C8" stroke="#723351" strokeWidth="1.2" />
          <rect x="158" y="32" width="40" height="46" rx="5" fill="#F9EEF3" stroke="#CC8BA6" strokeWidth="1.4" />
          {/* Shelf 2 */}
          <line x1="18" y1="146" x2="212" y2="146" stroke="#CC8BA6" strokeWidth="2" />
          <rect x="28" y="102" width="44" height="44" rx="5" fill="#904C6B" />
          <rect x="82" y="96" width="34" height="50" rx="5" fill="#F9EEF3" stroke="#904C6B" strokeWidth="1.4" />
          <rect x="126" y="106" width="38" height="40" rx="5" fill="#723351" />
          <rect x="174" y="100" width="26" height="46" rx="5" fill="#E9B1C8" />
          <text x="115" y="174" textAnchor="middle" fill="#371024" fontSize="11" fontWeight="700">
            Organised Product Shelves
          </text>
        </g>

        {/* Connector 1 */}
        <line x1="250" y1="115" x2="315" y2="115" stroke="url(#shelfBeam)" strokeWidth="2.4" strokeDasharray="8 10" className="animate-industry-signal motion-reduce:hidden" />

        {/* Center-Left: Barcode Scan */}
        <g transform="translate(315, 45)">
          <rect width="130" height="140" rx="14" fill="#FFFFFF" stroke="#904C6B" strokeWidth="1.6" />
          <g fill="#371024" transform="translate(32, 26)">
            <rect x="0" width="3" height="40" />
            <rect x="6" width="5" height="40" />
            <rect x="15" width="2" height="40" />
            <rect x="21" width="4" height="40" />
            <rect x="29" width="2" height="40" />
            <rect x="35" width="5" height="40" />
            <rect x="44" width="3" height="40" />
            <rect x="51" width="4" height="40" />
            <rect x="59" width="2" height="40" />
          </g>
          <line x1="24" y1="30" x2="106" y2="30" stroke="#904C6B" strokeWidth="2.5" className="animate-retail-scan motion-reduce:hidden" />
          <text x="65" y="96" textAnchor="middle" fill="#371024" fontSize="11" fontWeight="700">
            Barcode Scan
          </text>
          <text x="65" y="114" textAnchor="middle" fill="#723351" fontSize="9.5">
            Item Identified
          </text>
        </g>

        {/* Connector 2 */}
        <line x1="445" y1="115" x2="505" y2="115" stroke="url(#shelfBeam)" strokeWidth="2.4" strokeDasharray="8 10" className="animate-industry-signal motion-reduce:hidden" />

        {/* Center-Right: Checkout + Payment State */}
        <g transform="translate(505, 35)">
          <rect width="165" height="160" rx="14" fill="#371024" />
          <rect x="16" y="16" width="133" height="72" rx="8" fill="#FFFFFF" />
          <rect x="26" y="28" width="68" height="6" rx="2" fill="#904C6B" />
          <rect x="26" y="42" width="108" height="4" rx="2" fill="#E9B1C8" />
          <rect x="26" y="52" width="90" height="4" rx="2" fill="#E9B1C8" />
          <rect x="26" y="66" width="110" height="12" rx="4" fill="#F9EEF3" stroke="#904C6B" />
          <text x="81" y="75" textAnchor="middle" fill="#371024" fontSize="8.5" fontWeight="700">
            UPI / CARD / CASH
          </text>
          <text x="82" y="118" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="700">
            POS Checkout
          </text>
          <text x="82" y="136" textAnchor="middle" fill="#E9B1C8" fontSize="9.5">
            Offers &amp; GST Applied
          </text>
        </g>

        {/* Connector 3 */}
        <line x1="670" y1="115" x2="725" y2="115" stroke="url(#shelfBeam)" strokeWidth="2.4" strokeDasharray="8 10" className="animate-industry-signal motion-reduce:hidden" />

        {/* Right: Inventory Updated */}
        <g transform="translate(725, 45)">
          <rect width="135" height="140" rx="14" fill="#FFFFFF" stroke="#E9B1C8" strokeWidth="1.5" />
          <rect x="22" y="28" width="90" height="10" rx="4" fill="#371024" />
          <rect x="22" y="46" width="72" height="10" rx="4" fill="#904C6B" />
          <rect x="22" y="64" width="80" height="10" rx="4" fill="#CC8BA6" />
          <text x="67" y="102" textAnchor="middle" fill="#371024" fontSize="11" fontWeight="700">
            Stock Updated
          </text>
          <text x="67" y="118" textAnchor="middle" fill="#723351" fontSize="9.5">
            Live Shelf Count
          </text>
        </g>
      </svg>

      {/* Mobile Compact Flow */}
      <div className="sm:hidden space-y-2 text-[12.5px]">
        {["Organised Shelves & Catalogue", "Barcode Scan & SKU Match", "Checkout & Promotions", "Cash / UPI / Card Settlement", "Live Stock & Branch Sync"].map((step, i) => (
          <div key={step} className="flex items-center gap-3 bg-white border border-[#E9B1C8] rounded-lg px-3 py-2">
            <span className="font-bold text-[#904C6B] tabular-nums">0{i + 1}</span>
            <span className="font-semibold text-[#371024]">{step}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
