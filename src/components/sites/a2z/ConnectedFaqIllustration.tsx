interface ConnectedFaqIllustrationProps {
  activeIndex: number | null;
  totalQuestions: number;
  inView: boolean;
}

const NODE_POSITIONS = [
  { x: 38, y: 42, path: "M170 118 C115 118, 95 42, 38 42" },
  { x: 38, y: 78, path: "M170 130 C115 130, 95 78, 38 78" },
  { x: 38, y: 114, path: "M170 142 C115 142, 95 114, 38 114" },
  { x: 38, y: 150, path: "M170 154 C115 154, 95 150, 38 150" },
  { x: 38, y: 186, path: "M170 166 C115 166, 95 186, 38 186" },
  { x: 38, y: 222, path: "M170 178 C115 178, 95 222, 38 222" },
  { x: 38, y: 258, path: "M170 190 C115 190, 95 258, 38 258" },
  { x: 38, y: 294, path: "M170 202 C115 202, 95 294, 38 294" },
] as const;

export function ConnectedFaqIllustration({
  activeIndex,
  totalQuestions,
  inView,
}: ConnectedFaqIllustrationProps) {
  const activeNode = activeIndex !== null ? NODE_POSITIONS[activeIndex] : null;
  const activeLabel = activeIndex !== null ? String(activeIndex + 1).padStart(2, "0") : "—";

  return (
    <div
      className={`w-full max-w-[380px] lg:max-w-none mx-auto transition-all duration-700 ease-out motion-reduce:transition-none ${
        inView ? "opacity-100 scale-100" : "opacity-0 scale-95 motion-reduce:opacity-100 motion-reduce:scale-100"
      }`}
      aria-hidden="true"
    >
      <div className="rounded-3xl bg-[#F9EEF3]/70 border border-[#E9B1C8]/80 p-4 sm:p-6">
        <svg
          viewBox="0 0 380 336"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto block"
        >
          <defs>
            <linearGradient id="faq-hub-grad" x1="170" y1="68" x2="352" y2="262" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#FDF8FA" />
            </linearGradient>
            <linearGradient id="faq-header-grad" x1="170" y1="68" x2="352" y2="96" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#371024" />
              <stop offset="100%" stopColor="#551F3A" />
            </linearGradient>
          </defs>

          {/* Base connecting paths (01..08) */}
          {NODE_POSITIONS.slice(0, totalQuestions).map((node, idx) => {
            const isActive = activeIndex === idx;
            return (
              <g key={idx}>
                <path
                  d={node.path}
                  stroke={isActive ? "#904C6B" : "#E9B1C8"}
                  strokeWidth={isActive ? "2" : "1.25"}
                  strokeLinecap="round"
                  className={`transition-all duration-300 ${
                    inView ? "opacity-100" : "opacity-0 motion-reduce:opacity-100"
                  }`}
                />
                {/* Subtle light signal along the active connection */}
                {isActive && (
                  <path
                    d={node.path}
                    stroke="#E9B1C8"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeDasharray="10 18"
                    className="faq-signal-flow"
                  />
                )}
              </g>
            );
          })}

          {/* Question Marker Nodes (01..08) */}
          {NODE_POSITIONS.slice(0, totalQuestions).map((node, idx) => {
            const isActive = activeIndex === idx;
            const num = String(idx + 1).padStart(2, "0");
            return (
              <g key={num}>
                {isActive && (
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r="16"
                    fill="#E9B1C8"
                    fillOpacity="0.45"
                    className="faq-node-halo"
                  />
                )}
                <circle
                  cx={node.x}
                  cy={node.y}
                  r="12"
                  fill={isActive ? "#904C6B" : "#FFFFFF"}
                  stroke={isActive ? "#371024" : "#CC8BA6"}
                  strokeWidth={isActive ? "1.75" : "1.25"}
                  className="transition-colors duration-300"
                />
                <text
                  x={node.x}
                  y={node.y + 3.5}
                  textAnchor="middle"
                  fontSize="9.5"
                  fontWeight="700"
                  fill={isActive ? "#FFFFFF" : "#723351"}
                  style={{ fontFamily: "var(--font-sans)" }}
                >
                  {num}
                </text>
              </g>
            );
          })}

          {/* Central Atriowings Billing Interface Outline */}
          <g>
            {/* Outer device/interface frame */}
            <rect
              x="170"
              y="68"
              width="182"
              height="194"
              rx="14"
              fill="url(#faq-hub-grad)"
              stroke={activeNode ? "#904C6B" : "#CC8BA6"}
              strokeWidth="1.75"
              className="transition-colors duration-300"
            />

            {/* Header bar */}
            <path
              d="M170 82C170 74.268 176.268 68 184 68H338C345.732 68 352 74.268 352 82V96H170V82Z"
              fill="url(#faq-header-grad)"
            />
            <circle cx="184" cy="82" r="2.8" fill="#E9B1C8" />
            <circle cx="194" cy="82" r="2.8" fill="#CC8BA6" />
            <circle cx="204" cy="82" r="2.8" fill="#AE6987" />

            {/* Live response status indicator */}
            <rect x="298" y="75" width="42" height="14" rx="7" fill="#723351" />
            <circle
              cx="307"
              cy="82"
              r="2.6"
              fill={activeNode ? "#E9B1C8" : "#CC8BA6"}
              className={activeNode ? "faq-node-halo" : ""}
            />
            <text
              x="324"
              y="85"
              textAnchor="middle"
              fontSize="7.5"
              fontWeight="700"
              fill="#FFFFFF"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              Q {activeLabel}
            </text>

            {/* Integrated Invoice / Receipt Outline */}
            <rect
              x="184"
              y="110"
              width="94"
              height="112"
              rx="8"
              fill="#FFFFFF"
              stroke="#E9B1C8"
              strokeWidth="1.25"
            />
            {/* Invoice header & rupee glyph */}
            <rect x="193" y="120" width="42" height="6" rx="3" fill="#371024" fillOpacity="0.85" />
            <rect x="193" y="131" width="28" height="4" rx="2" fill="#AE6987" fillOpacity="0.65" />
            <circle cx="261" cy="126" r="9" fill="#F9EEF3" stroke="#CC8BA6" strokeWidth="1" />
            <path
              d="M258 122.5H264M258 125H264M259.6 122.5C261.1 122.5 262 123.3 262 124.5C262 125.7 261 126.5 259.2 126.5H258.4L262.2 130"
              stroke="#904C6B"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Invoice line items */}
            <line x1="193" y1="145" x2="269" y2="145" stroke="#F9EEF3" strokeWidth="1.2" />
            <rect x="193" y="153" width="46" height="4.5" rx="2.25" fill="#723351" fillOpacity="0.35" />
            <rect x="249" y="153" width="20" height="4.5" rx="2.25" fill="#371024" fillOpacity="0.5" />
            <rect x="193" y="165" width="38" height="4.5" rx="2.25" fill="#723351" fillOpacity="0.35" />
            <rect x="249" y="165" width="20" height="4.5" rx="2.25" fill="#371024" fillOpacity="0.5" />
            <rect x="193" y="177" width="42" height="4.5" rx="2.25" fill="#723351" fillOpacity="0.35" />
            <rect x="249" y="177" width="20" height="4.5" rx="2.25" fill="#371024" fillOpacity="0.5" />

            {/* Invoice total & GST badge */}
            <line x1="193" y1="191" x2="269" y2="191" stroke="#E9B1C8" strokeWidth="1.2" />
            <rect x="193" y="200" width="28" height="6" rx="3" fill="#904C6B" />
            <rect x="243" y="200" width="26" height="6" rx="3" fill="#371024" />

            {/* Question / Message Indicator Card */}
            <rect
              x="288"
              y="110"
              width="50"
              height="52"
              rx="8"
              fill="#F9EEF3"
              stroke={activeNode ? "#904C6B" : "#E9B1C8"}
              strokeWidth="1.25"
            />
            <circle cx="313" cy="129" r="9.5" fill="#904C6B" />
            <text
              x="313"
              y="133"
              textAnchor="middle"
              fontSize="11"
              fontWeight="800"
              fill="#FFFFFF"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              ?
            </text>
            <rect x="298" y="145" width="30" height="4" rx="2" fill="#723351" fillOpacity="0.45" />
            <rect x="303" y="152" width="20" height="3.5" rx="1.75" fill="#AE6987" fillOpacity="0.5" />

            {/* Status Indicators (POS · Stock · GST) */}
            <rect
              x="288"
              y="172"
              width="50"
              height="50"
              rx="8"
              fill="#FFFFFF"
              stroke="#E9B1C8"
              strokeWidth="1.25"
            />
            <circle cx="299" cy="185" r="3" fill="#904C6B" />
            <rect x="306" y="183" width="24" height="4" rx="2" fill="#551F3A" fillOpacity="0.65" />
            <circle cx="299" cy="197" r="3" fill="#AE6987" />
            <rect x="306" y="195" width="22" height="4" rx="2" fill="#551F3A" fillOpacity="0.55" />
            <circle cx="299" cy="209" r="3" fill="#371024" />
            <rect x="306" y="207" width="20" height="4" rx="2" fill="#551F3A" fillOpacity="0.55" />

            {/* Bottom Connection Summary Strip */}
            <rect x="184" y="232" width="154" height="18" rx="6" fill="#F9EEF3" />
            <circle cx="195" cy="241" r="3" fill={activeNode ? "#904C6B" : "#CC8BA6"} />
            <text
              x="204"
              y="244"
              fontSize="8"
              fontWeight="600"
              fill="#551F3A"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              {activeNode
                ? `Connected to Question ${activeLabel}`
                : "Select a question to inspect"}
            </text>
          </g>
        </svg>
      </div>
    </div>
  );
}
