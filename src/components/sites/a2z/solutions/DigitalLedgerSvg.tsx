"use client";

export function DigitalLedgerSvg() {
  return (
    <div className="w-full rounded-2xl bg-white border border-[#CC8BA6]/80 p-4 sm:p-6 shadow-[0_18px_42px_-14px_rgba(55,16,36,0.14)]">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-[#E9B1C8]">
        <span className="text-[11px] font-bold uppercase tracking-widest text-[#904C6B]">
          The Digital Shop Ledger
        </span>
        <span className="text-[12px] font-semibold text-[#551F3A]">
          Transaction Entry &rarr; Customer Balance &rarr; Payment Link &rarr; Account Updated
        </span>
      </div>

      <svg
        viewBox="0 0 820 220"
        className="w-full h-auto hidden sm:block"
        role="img"
        aria-label="Digital shop ledger animation showing transaction entry updating customer balance and payment link"
      >
        <defs>
          <linearGradient id="ledgerGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#E9B1C8" />
            <stop offset="100%" stopColor="#723351" />
          </linearGradient>
        </defs>

        {/* Ledger Sheet Outline */}
        <rect x="20" y="16" width="460" height="188" rx="14" fill="#FDF8FA" stroke="#CC8BA6" strokeWidth="1.5" />
        <rect x="20" y="16" width="460" height="36" rx="14" fill="#371024" />
        <text x="42" y="39" fill="#FFFFFF" fontSize="11.5" fontWeight="700">
          Customer &amp; Supplier Ledger
        </text>
        <text x="458" y="39" textAnchor="end" fill="#E9B1C8" fontSize="10" fontWeight="600">
          Purchase &amp; Payment Sequence
        </text>

        {/* Ledger Ruled Rows */}
        {[72, 106, 140, 174].map((y, idx) => (
          <g key={y}>
            <line x1="36" y1={y + 18} x2="464" y2={y + 18} stroke="#E9B1C8" strokeWidth="1" />
            <circle cx="48" cy={y} r="5" fill={idx === 2 ? "#904C6B" : "#CC8BA6"} />
            <rect x="66" y={y - 5} width={idx === 2 ? 170 : 140} height="10" rx="3" fill={idx === 2 ? "#371024" : "#E9B1C8"} />
            <rect x="330" y={y - 5} width="64" height="10" rx="3" fill={idx === 2 ? "#904C6B" : "#F9EEF3"} stroke="#CC8BA6" />
            <rect x="410" y={y - 5} width="48" height="10" rx="3" fill={idx === 2 ? "#723351" : "#E9B1C8"} />
          </g>
        ))}

        {/* Signal connecting Ledger Entry to Account Card */}
        <path
          d="M 480 120 C 520 120, 520 75, 560 75"
          fill="none"
          stroke="url(#ledgerGrad)"
          strokeWidth="2.4"
          strokeDasharray="8 10"
          className="animate-industry-signal motion-reduce:hidden"
        />
        <path
          d="M 480 140 C 520 140, 520 165, 560 165"
          fill="none"
          stroke="url(#ledgerGrad)"
          strokeWidth="2.4"
          strokeDasharray="8 10"
          className="animate-industry-signal motion-reduce:hidden"
        />

        {/* Right Top: Customer Account Balance */}
        <g transform="translate(560, 26)">
          <rect width="235" height="82" rx="12" fill="#371024" />
          <text x="18" y="30" fill="#E9B1C8" fontSize="10" fontWeight="700">
            CUSTOMER CREDIT LEDGER
          </text>
          <text x="18" y="50" fill="#FFFFFF" fontSize="12.5" fontWeight="700">
            Balance &amp; History Synced
          </text>
          <rect x="18" y="60" width="140" height="6" rx="3" fill="#904C6B" />
        </g>

        {/* Right Bottom: Supplier & Payment Reconciliation */}
        <g transform="translate(560, 122)">
          <rect width="235" height="82" rx="12" fill="#F9EEF3" stroke="#904C6B" strokeWidth="1.5" />
          <text x="18" y="30" fill="#904C6B" fontSize="10" fontWeight="700">
            PAYMENT &amp; SUPPLIER RECORD
          </text>
          <text x="18" y="50" fill="#371024" fontSize="12.5" fontWeight="700">
            Dues &amp; Payables Reconciled
          </text>
          <rect x="18" y="60" width="160" height="6" rx="3" fill="#CC8BA6" />
        </g>
      </svg>

      <div className="sm:hidden space-y-2 text-[12.5px]">
        {["Counter Bill & Loose Quantity", "Customer Credit Ledger Entry", "Payment Receipt Linked", "Supplier Purchase & Balance Synced"].map((item, i) => (
          <div key={item} className="flex items-center justify-between border-b border-[#E9B1C8] py-2">
            <span className="font-semibold text-[#371024]">{item}</span>
            <span className="text-[11px] font-bold text-[#904C6B]">0{i + 1}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
