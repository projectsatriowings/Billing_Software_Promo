"use client";

export function ProduceScaleSvg() {
  return (
    <div className="w-full rounded-2xl bg-white border border-[#E9B1C8] p-4 sm:p-6 lg:p-8">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-[#E9B1C8]/70">
        <span className="text-[11px] font-bold uppercase tracking-widest text-[#904C6B]">
          Fresh Produce in Motion
        </span>
        <span className="text-[12px] font-semibold text-[#551F3A]">
          Produce Selection &rarr; Weighing Measurement &rarr; Weight &amp; Rate &rarr; Billing Line
        </span>
      </div>

      <svg
        viewBox="0 0 880 220"
        className="w-full h-auto hidden sm:block"
        role="img"
        aria-label="Fresh produce weighing scale animation showing produce measured in kg and grams connecting to billing"
      >
        <defs>
          <linearGradient id="produceGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#E9B1C8" />
            <stop offset="100%" stopColor="#723351" />
          </linearGradient>
        </defs>

        {/* Left: Minimal Organic Produce Silhouettes */}
        <g transform="translate(30, 32)">
          <rect width="190" height="156" rx="16" fill="#FDF8FA" stroke="#E9B1C8" strokeWidth="1.5" />
          {/* Abstract botanical/produce contours */}
          <circle cx="72" cy="76" r="24" fill="#E9B1C8" stroke="#723351" strokeWidth="1.5" />
          <path d="M72 52 Q80 40 90 44" fill="none" stroke="#371024" strokeWidth="2" strokeLinecap="round" />
          <ellipse cx="122" cy="84" rx="22" ry="18" fill="#CC8BA6" stroke="#723351" strokeWidth="1.5" />
          <path d="M122 66 Q128 54 136 58" fill="none" stroke="#371024" strokeWidth="2" strokeLinecap="round" />
          <text x="95" y="132" textAnchor="middle" fill="#371024" fontSize="11.5" fontWeight="700">
            Fresh Loose Produce
          </text>
        </g>

        <line x1="220" y1="110" x2="295" y2="110" stroke="url(#produceGrad)" strokeWidth="2.4" strokeDasharray="8 10" className="animate-industry-signal motion-reduce:hidden" />

        {/* Center: Weighing Scale Illustration with Animated Measurement Bar */}
        <g transform="translate(295, 22)">
          <rect width="270" height="176" rx="16" fill="#371024" />
          {/* Scale Platter */}
          <rect x="65" y="28" width="140" height="10" rx="5" fill="#E9B1C8" />
          <line x1="135" y1="38" x2="135" y2="58" stroke="#CC8BA6" strokeWidth="3" />
          {/* Measurement Meter */}
          <rect x="40" y="58" width="190" height="58" rx="10" fill="#FFFFFF" />
          <line x1="56" y1="86" x2="214" y2="86" stroke="#E9B1C8" strokeWidth="2" />
          <rect
            x="64"
            y="78"
            width="28"
            height="16"
            rx="4"
            fill="#904C6B"
            className="animate-textile-measure motion-reduce:hidden"
          />
          <text x="135" y="72" textAnchor="middle" fill="#723351" fontSize="9.5" fontWeight="700">
            WEIGHT IN KG / GRAMS
          </text>
          <text x="135" y="142" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700">
            Electronic Scale &amp; Manual Entry
          </text>
          <text x="135" y="158" textAnchor="middle" fill="#E9B1C8" fontSize="9.5">
            Daily Rate Updates &amp; Speed Keys
          </text>
        </g>

        <line x1="565" y1="110" x2="640" y2="110" stroke="url(#produceGrad)" strokeWidth="2.4" strokeDasharray="8 10" className="animate-industry-signal motion-reduce:hidden" />

        {/* Right: Billing Interface */}
        <g transform="translate(640, 32)">
          <rect width="210" height="156" rx="16" fill="#F9EEF3" stroke="#904C6B" strokeWidth="1.5" />
          <rect x="24" y="28" width="162" height="12" rx="4" fill="#371024" />
          <rect x="24" y="50" width="120" height="10" rx="4" fill="#904C6B" />
          <rect x="24" y="68" width="142" height="10" rx="4" fill="#CC8BA6" />
          <rect x="24" y="88" width="162" height="14" rx="4" fill="#FFFFFF" stroke="#904C6B" />
          <text x="105" y="128" textAnchor="middle" fill="#371024" fontSize="11.5" fontWeight="700">
            Counter Billing Line
          </text>
          <text x="105" y="143" textAnchor="middle" fill="#723351" fontSize="9.5">
            Exact Per-kg Tax &amp; Print
          </text>
        </g>
      </svg>

      <div className="sm:hidden space-y-2 text-[12.5px]">
        {["Select Fresh Produce Item", "Measure Weight (kg / grams)", "Apply Daily Rate via Speed Keys", "Print Bill & Update Stock"].map((s, i) => (
          <div key={s} className="flex items-center gap-3 bg-[#FDF8FA] border border-[#E9B1C8] rounded-lg px-3 py-2">
            <span className="font-bold text-[#904C6B]">0{i + 1}</span>
            <span className="font-semibold text-[#371024]">{s}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
