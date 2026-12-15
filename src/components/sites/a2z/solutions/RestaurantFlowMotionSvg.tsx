"use client";

export function RestaurantFlowMotionSvg() {
  const stages = [
    { x: 100, step: "01", label: "Table QR Scan", sub: "Guest phone menu" },
    { x: 320, step: "02", label: "Kitchen KDS & KOT", sub: "Station routing" },
    { x: 540, step: "03", label: "Takeaway Tokens", sub: "Parcel & counter" },
    { x: 760, step: "04", label: "GST & UPI Settle", sub: "Thermal bill print" },
  ];

  return (
    <div className="w-full rounded-2xl bg-[#371024] border border-[#723351] p-4 sm:p-6 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-[#723351]">
        <span className="text-[11px] font-bold uppercase tracking-widest text-[#E9B1C8]">
          Dine-In, Kitchen &amp; Takeaway in Sync
        </span>
        <span className="text-[11.5px] font-semibold text-[#CC8BA6]">
          Table QR &rarr; KDS &amp; KOT &rarr; Token Parcel &rarr; Bill &amp; UPI
        </span>
      </div>

      <svg
        viewBox="0 0 860 175"
        className="w-full h-auto block"
        role="img"
        aria-label="Restaurant workflow: Table QR Scan to Kitchen KDS and KOT to Takeaway Tokens to GST and UPI Settlement"
      >
        <defs>
          <linearGradient id="restNeonPath" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#904C6B" stopOpacity="0.3" />
            <stop offset="50%" stopColor="#E9B1C8" stopOpacity="1" />
            <stop offset="100%" stopColor="#904C6B" stopOpacity="0.3" />
          </linearGradient>
        </defs>

        <line x1="100" y1="64" x2="760" y2="64" stroke="#723351" strokeWidth="2" />
        <line
          x1="100"
          y1="64"
          x2="760"
          y2="64"
          stroke="url(#restNeonPath)"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeDasharray="110 210"
          className="animate-neon-path motion-reduce:hidden"
        />

        {stages.map((s, idx) => (
          <g key={s.step}>
            <circle
              cx={s.x}
              cy="64"
              r="24"
              fill="#904C6B"
              fillOpacity="0.22"
              stroke="#E9B1C8"
              strokeOpacity="0.35"
              strokeWidth="1"
              className="animate-neon-node motion-reduce:hidden"
              style={{ animationDelay: `${idx * 0.65}s` }}
            />
            <circle cx={s.x} cy="64" r="17" fill="#551F3A" stroke="#E9B1C8" strokeWidth="1.75" />
            <text
              x={s.x}
              y="68"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="11"
              fontWeight="700"
              fontFamily="sans-serif"
            >
              {s.step}
            </text>
            <text
              x={s.x}
              y="108"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="13.5"
              fontWeight="700"
              fontFamily="sans-serif"
            >
              {s.label}
            </text>
            <text
              x={s.x}
              y="128"
              textAnchor="middle"
              fill="#E9B1C8"
              fillOpacity="0.88"
              fontSize="11"
              fontFamily="sans-serif"
            >
              {s.sub}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
