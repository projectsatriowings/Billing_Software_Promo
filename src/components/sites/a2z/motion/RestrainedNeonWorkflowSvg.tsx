"use client";

export function RestrainedNeonWorkflowSvg({ compact = false }: { compact?: boolean }) {
  const nodes = [
    { x: 110, step: "01", title: "Barcode Scan", sub: "Instant SKU lookup" },
    { x: 350, step: "02", title: "Stock Sync", sub: "Variant & branch update" },
    { x: 590, step: "03", title: "GST Invoice", sub: "CGST / SGST / IGST" },
    { x: 830, step: "04", title: "Day Closing", sub: "Cash, UPI & card tally" },
  ];

  return (
    <div className="w-full rounded-2xl bg-[#371024] border border-[#723351] p-4 sm:p-6 overflow-hidden">
      <div className="flex items-center justify-between gap-2 mb-3">
        <span className="text-[11px] font-bold uppercase tracking-widest text-[#E9B1C8]">
          Restrained Brand-Derived Neon Flow
        </span>
        <span className="text-[11px] font-medium text-[#CC8BA6]">
          #E9B1C8 &middot; #CC8BA6 &middot; #904C6B
        </span>
      </div>

      <svg
        viewBox={compact ? "0 0 940 205" : "0 0 940 190"}
        className="w-full h-auto block"
        role="img"
        aria-label="Billing workflow from Barcode Scan to Day Closing with luminous rose data flow"
      >
        <defs>
          <linearGradient id="neonFlowStroke" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#904C6B" stopOpacity="0.25" />
            <stop offset="45%" stopColor="#E9B1C8" stopOpacity="0.95" />
            <stop offset="55%" stopColor="#FFFFFF" stopOpacity="1" />
            <stop offset="65%" stopColor="#E9B1C8" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#904C6B" stopOpacity="0.25" />
          </linearGradient>
          <filter id="softRoseGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Subtle Architectural Grid Lines */}
        <line x1="110" y1="68" x2="830" y2="68" stroke="#723351" strokeWidth="2" />

        {/* Soft Luminous Trail */}
        <line
          x1="110"
          y1="68"
          x2="830"
          y2="68"
          stroke="url(#neonFlowStroke)"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeDasharray="110 210"
          filter="url(#softRoseGlow)"
          className="animate-neon-path motion-reduce:hidden"
        />

        {/* Nodes */}
        {nodes.map((node, idx) => (
          <g key={node.step}>
            {/* Controlled Halo */}
            <circle
              cx={node.x}
              cy="68"
              r="26"
              fill="#904C6B"
              fillOpacity="0.22"
              stroke="#E9B1C8"
              strokeOpacity="0.35"
              strokeWidth="1"
              className="animate-neon-node motion-reduce:hidden"
              style={{ animationDelay: `${idx * 0.65}s` }}
            />
            <circle
              cx={node.x}
              cy="68"
              r="18"
              fill="#551F3A"
              stroke="#E9B1C8"
              strokeWidth="1.75"
            />
            <text
              x={node.x}
              y="72"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="11.5"
              fontWeight="700"
              fontFamily="sans-serif"
            >
              {node.step}
            </text>

            <text
              x={node.x}
              y="114"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="14"
              fontWeight="700"
              fontFamily="sans-serif"
            >
              {node.title}
            </text>
            <text
              x={node.x}
              y="134"
              textAnchor="middle"
              fill="#E9B1C8"
              fillOpacity="0.86"
              fontSize="11.5"
              fontFamily="sans-serif"
            >
              {node.sub}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
