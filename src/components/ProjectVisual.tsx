/**
 * Abstract, purpose-drawn project illustrations.
 * These are design mockups — not screenshots of real applications.
 */

import type { ReactNode } from "react";

type Props = { variant: "analytics" | "trends" | "eco" | "fraud" | "forecast" | "vision"; accent: "gold" | "azure" };

const A = "#D6B46A";
const B = "#568BFF";

function Frame({ children, accent }: { children: ReactNode; accent: "gold" | "azure" }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#070A10]">
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            accent === "gold"
              ? "radial-gradient(65% 65% at 82% 12%, rgba(214,180,106,.16), transparent 68%)"
              : "radial-gradient(65% 65% at 82% 12%, rgba(86,139,255,.18), transparent 68%)",
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,.05) 1px, transparent 1px)",
          backgroundSize: "34px 34px",
        }}
      />
      <svg viewBox="0 0 400 250" className="relative h-full w-full" aria-hidden focusable="false">
        {children}
      </svg>
    </div>
  );
}

function Chrome({ label }: { label: string }) {
  return (
    <g>
      <rect x="0" y="0" width="400" height="24" fill="rgba(255,255,255,.035)" />
      <line x1="0" y1="24" x2="400" y2="24" stroke="rgba(255,255,255,.09)" />
      <circle cx="14" cy="12" r="3" fill="rgba(255,255,255,.22)" />
      <circle cx="25" cy="12" r="3" fill="rgba(255,255,255,.14)" />
      <circle cx="36" cy="12" r="3" fill="rgba(255,255,255,.08)" />
      <text x="52" y="15.5" fill="rgba(255,255,255,.34)" fontSize="7" letterSpacing="1.4" fontFamily="monospace">
        {label}
      </text>
    </g>
  );
}

export default function ProjectVisual({ variant, accent }: Props) {
  const c = accent === "gold" ? A : B;

  if (variant === "analytics") {
    return (
      <Frame accent={accent}>
        <Chrome label="DATASPHERE / ADMIN" />
        <rect x="0" y="24" width="64" height="226" fill="rgba(255,255,255,.028)" />
        <line x1="64" y1="24" x2="64" y2="250" stroke="rgba(255,255,255,.07)" />
        <circle cx="18" cy="42" r="5" fill={c} opacity=".85" />
        <rect x="30" y="39" width="22" height="4" rx="2" fill="rgba(255,255,255,.22)" />
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <rect x="14" y={64 + i * 20} width="40" height="4" rx="2" fill="rgba(255,255,255,.13)" />
            {i === 0 && <rect x="8" y={58 + i * 20} width="2" height="16" rx="1" fill={c} />}
          </g>
        ))}
        <text x="82" y="44" fill="rgba(255,255,255,.5)" fontSize="7" letterSpacing="1.6" fontFamily="monospace">
          AUDIT · USERS · DATASETS
        </text>

        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect x={82 + i * 74} y="56" width="66" height="42" rx="6" fill="rgba(255,255,255,.045)" stroke="rgba(255,255,255,.08)" />
            <rect x={90 + i * 74} y="65" width="22" height="3" rx="1.5" fill="rgba(255,255,255,.2)" />
            <text x={90 + i * 74} y="88" fill={i === 0 ? c : "rgba(255,255,255,.75)"} fontSize="13" fontFamily="monospace">
              {["12.4k", "87%", "34"][i]}
            </text>
          </g>
        ))}

        <rect x="82" y="110" width="216" height="96" rx="8" fill="rgba(255,255,255,.035)" stroke="rgba(255,255,255,.08)" />
        <defs>
          <linearGradient id="ag" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={c} stopOpacity=".34" />
            <stop offset="1" stopColor={c} stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M92 186 L116 168 L140 176 L164 148 L188 156 L212 128 L236 136 L260 112 L286 118 L286 198 L92 198 Z"
          fill="url(#ag)"
        />
        <path
          d="M92 186 L116 168 L140 176 L164 148 L188 156 L212 128 L236 136 L260 112 L286 118"
          fill="none"
          stroke={c}
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        {[92, 116, 140, 164, 188, 212, 236, 260, 286].map((x, i) => (
          <circle key={x} cx={x} cy={[186, 168, 176, 148, 156, 128, 136, 112, 118][i]} r="1.8" fill="#070A10" stroke={c} strokeWidth="1.2" />
        ))}

        <rect x="308" y="110" width="76" height="96" rx="8" fill="rgba(255,255,255,.035)" stroke="rgba(255,255,255,.08)" />
        <text x="318" y="126" fill="rgba(255,255,255,.4)" fontSize="6.5" letterSpacing="1.2" fontFamily="monospace">
          RISK
        </text>
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <rect x={318} y={136 + i * 16} width="56" height="4" rx="2" fill="rgba(255,255,255,.08)" />
            <rect x={318} y={136 + i * 16} width={[44, 30, 50, 22][i]} height="4" rx="2" fill={i === 1 ? B : c} opacity=".8" />
          </g>
        ))}
        <text x="82" y="228" fill="rgba(255,255,255,.28)" fontSize="6.5" letterSpacing="1.4" fontFamily="monospace">
          pytest · RBAC · DOCKER COMPOSE
        </text>
      </Frame>
    );
  }

  if (variant === "trends") {
    return (
      <Frame accent={accent}>
        <Chrome label="BRAND TREND INTELLIGENCE" />
        {["AMAZON", "FLIPKART", "MYNTRA", "MEESHO"].map((p, i) => (
          <g key={p}>
            <rect
              x={16 + i * 52}
              y="34"
              width="46"
              height="15"
              rx="7.5"
              fill="rgba(255,255,255,.05)"
              stroke="rgba(255,255,255,.1)"
            />
            <text x={39 + i * 52} y="44" textAnchor="middle" fill="rgba(255,255,255,.5)" fontSize="5.5" letterSpacing="0.6" fontFamily="monospace">
              {p}
            </text>
          </g>
        ))}
        <rect x="16" y="58" width="252" height="176" rx="8" fill="rgba(255,255,255,.03)" stroke="rgba(255,255,255,.08)" />
        {[0, 1, 2, 3].map((i) => (
          <line key={i} x1="28" y1={86 + i * 34} x2="256" y2={86 + i * 34} stroke="rgba(255,255,255,.055)" />
        ))}
        <path d="M28 200 L60 182 L92 190 L124 160 L156 168 L188 132 L220 142 L252 108" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" />
        <path d="M28 208 L60 200 L92 206 L124 186 L156 194 L188 172 L220 180 L252 156" fill="none" stroke={B} strokeWidth="1.4" strokeDasharray="3 3" opacity=".85" />
        <path d="M28 190 L60 196 L92 174 L124 182 L156 156 L188 164 L220 138 L252 146" fill="none" stroke="rgba(255,255,255,.35)" strokeWidth="1.1" />
        <circle cx="252" cy="108" r="3" fill={c} />
        <text x="226" y="100" fill={c} fontSize="6" fontFamily="monospace">
          +38%
        </text>

        <rect x="278" y="58" width="106" height="84" rx="8" fill="rgba(255,255,255,.03)" stroke="rgba(255,255,255,.08)" />
        <text x="288" y="74" fill="rgba(255,255,255,.4)" fontSize="6" letterSpacing="1" fontFamily="monospace">
          SOCIAL SIGNAL
        </text>
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect x="288" y={84 + i * 17} width="86" height="10" rx="3" fill="rgba(255,255,255,.05)" />
            <rect x="288" y={84 + i * 17} width={[62, 44, 74][i]} height="10" rx="3" fill={i === 2 ? B : c} opacity=".55" />
          </g>
        ))}
        <rect x="278" y="150" width="106" height="84" rx="8" fill="rgba(255,255,255,.03)" stroke="rgba(255,255,255,.08)" />
        <text x="288" y="166" fill="rgba(255,255,255,.4)" fontSize="6" letterSpacing="1" fontFamily="monospace">
          FORECAST
        </text>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <rect
            key={i}
            x={290 + i * 14}
            y={216 - [18, 26, 22, 34, 40, 48][i]}
            width="8"
            height={[18, 26, 22, 34, 40, 48][i]}
            rx="1.5"
            fill={i > 3 ? B : c}
            opacity={i > 3 ? 0.55 : 0.85}
          />
        ))}
        <line x1="290" y1="216" x2="376" y2="216" stroke="rgba(255,255,255,.12)" />
      </Frame>
    );
  }

  if (variant === "eco") {
    return (
      <Frame accent={accent}>
        <Chrome label="ECO-LEDGER / COMMUNITY" />
        <circle cx="150" cy="138" r="62" fill="none" stroke="rgba(255,255,255,.07)" />
        <circle cx="150" cy="138" r="44" fill="none" stroke={c} strokeOpacity=".35" strokeDasharray="4 6" />
        <circle cx="150" cy="138" r="20" fill="rgba(214,180,106,.10)" stroke={c} strokeOpacity=".7" />
        <path
          d="M150 126 a12 12 0 0 1 0 24 M150 150 a12 12 0 0 1 0 -24"
          fill="none"
          stroke={c}
          strokeWidth="1.4"
        />
        {[
          [208, 96],
          [224, 152],
          [182, 196],
          [96, 176],
          [84, 112],
          [196, 78],
        ].map(([x, y], i) => (
          <g key={i}>
            <line x1="150" y1="138" x2={x} y2={y} stroke={i % 2 ? "rgba(86,139,255,.35)" : "rgba(214,180,106,.3)"} strokeDasharray="2 3" />
            <circle cx={x} cy={y} r="4.5" fill="#0B1018" stroke={i % 2 ? B : c} strokeWidth="1.3" />
            <circle cx={x} cy={y} r="1.6" fill={i % 2 ? B : c} />
          </g>
        ))}

        <rect x="264" y="60" width="120" height="34" rx="7" fill="rgba(255,255,255,.04)" stroke="rgba(255,255,255,.09)" />
        <text x="276" y="76" fill={c} fontSize="8" letterSpacing="1" fontFamily="monospace">
          IVR
        </text>
        <text x="276" y="87" fill="rgba(255,255,255,.45)" fontSize="5.5" fontFamily="monospace">
          voice reporting
        </text>
        <rect x="264" y="102" width="120" height="34" rx="7" fill="rgba(255,255,255,.04)" stroke="rgba(255,255,255,.09)" />
        <text x="276" y="118" fill={B} fontSize="8" letterSpacing="1" fontFamily="monospace">
          USSD
        </text>
        <text x="276" y="129" fill="rgba(255,255,255,.45)" fontSize="5.5" fontFamily="monospace">
          no internet needed
        </text>
        <rect x="264" y="144" width="120" height="34" rx="7" fill="rgba(255,255,255,.04)" stroke="rgba(255,255,255,.09)" />
        <text x="276" y="160" fill="rgba(255,255,255,.7)" fontSize="8" letterSpacing="1" fontFamily="monospace">
          NO SMARTPHONE
        </text>
        <text x="276" y="171" fill="rgba(255,255,255,.45)" fontSize="5.5" fontFamily="monospace">
          inclusive by design
        </text>

        <rect x="16" y="200" width="150" height="32" rx="7" fill="rgba(214,180,106,.07)" stroke="rgba(214,180,106,.22)" />
        <text x="28" y="214" fill={c} fontSize="6.5" letterSpacing="1.2" fontFamily="monospace">
          SRISHTI HACKATHON
        </text>
        <text x="28" y="224" fill="rgba(255,255,255,.5)" fontSize="6" fontFamily="monospace">
          3rd place · 160 teams
        </text>
      </Frame>
    );
  }

  if (variant === "fraud") {
    return (
      <Frame accent={accent}>
        <Chrome label="FRAUD RISK / LIVE SIGNALS" />
        <path d="M60 156 A70 70 0 0 1 200 156" fill="none" stroke="rgba(255,255,255,.08)" strokeWidth="8" strokeLinecap="round" />
        <path d="M60 156 A70 70 0 0 1 166 96" fill="none" stroke={B} strokeWidth="8" strokeLinecap="round" opacity=".85" />
        <path d="M166 96 A70 70 0 0 1 196 118" fill="none" stroke="#E0674F" strokeWidth="8" strokeLinecap="round" opacity=".9" />
        <circle cx="130" cy="156" r="4" fill="#fff" />
        <line x1="130" y1="156" x2="176" y2="108" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
        <text x="130" y="186" textAnchor="middle" fill="rgba(255,255,255,.85)" fontSize="18" fontFamily="monospace">
          0.82
        </text>
        <text x="130" y="199" textAnchor="middle" fill="rgba(255,255,255,.4)" fontSize="6" letterSpacing="1.4" fontFamily="monospace">
          UNIFIED RISK SCORE
        </text>

        {[
          { label: "UPI TRANSACTION", value: 0.71, color: "#E0674F" },
          { label: "PHISHING EMAIL", value: 0.44, color: A },
          { label: "SCAM-CALL TEXT", value: 0.28, color: B },
        ].map((s, i) => (
          <g key={s.label}>
            <rect x="246" y={50 + i * 60} width="138" height="48" rx="7" fill="rgba(255,255,255,.04)" stroke="rgba(255,255,255,.08)" />
            <text x="258" y={68 + i * 60} fill="rgba(255,255,255,.55)" fontSize="6.5" letterSpacing="1" fontFamily="monospace">
              {s.label}
            </text>
            <rect x="258" y={78 + i * 60} width="114" height="4" rx="2" fill="rgba(255,255,255,.08)" />
            <rect x="258" y={78 + i * 60} width={114 * s.value} height="4" rx="2" fill={s.color} />
            <text x="372" y={68 + i * 60} textAnchor="end" fill={s.color} fontSize="7" fontFamily="monospace">
              {s.value.toFixed(2)}
            </text>
          </g>
        ))}

        <rect x="246" y="230" width="138" height="1" fill="rgba(255,255,255,.08)" />
        <text x="16" y="240" fill="rgba(255,255,255,.3)" fontSize="6" letterSpacing="1.2" fontFamily="monospace">
          PYTHON · MULTI-CHANNEL SIGNALS · DASHBOARD CONCEPT
        </text>
        <line x1="16" y1="30" x2="16" y2="222" stroke="rgba(255,255,255,.06)" />
      </Frame>
    );
  }

  if (variant === "forecast") {
    return (
      <Frame accent={accent}>
        <Chrome label="COURSE DEMAND / EXCEL MODEL" />
        <text x="16" y="46" fill="rgba(255,255,255,.55)" fontSize="7" letterSpacing="1.4" fontFamily="monospace">
          ENROLMENT HISTORY + FORECAST
        </text>
        {[0, 1, 2, 3, 4].map((i) => (
          <line key={i} x1="16" y1={72 + i * 32} x2="384" y2={72 + i * 32} stroke="rgba(255,255,255,.05)" />
        ))}
        {[32, 44, 38, 56, 62, 50, 70, 78, 84, 96].map((h, i) => {
          const x = 22 + i * 24;
          const forecast = i >= 7;
          return (
            <rect
              key={i}
              x={x}
              y={216 - h}
              width="14"
              height={h}
              rx="2"
              fill={forecast ? B : c}
              opacity={forecast ? 0.4 : 0.8}
              stroke={forecast ? B : "none"}
              strokeDasharray={forecast ? "2 2" : undefined}
            />
          );
        })}
        <line x1="188" y1="60" x2="188" y2="220" stroke="rgba(255,255,255,.18)" strokeDasharray="3 4" />
        <text x="194" y="70" fill="rgba(255,255,255,.4)" fontSize="6" letterSpacing="1" fontFamily="monospace">
          FORECAST →
        </text>

        <rect x="286" y="88" width="98" height="58" rx="7" fill="rgba(255,255,255,.04)" stroke="rgba(255,255,255,.09)" />
        <text x="296" y="104" fill="rgba(255,255,255,.4)" fontSize="5.8" letterSpacing="1" fontFamily="monospace">
          PIVOT SUMMARY
        </text>
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect x="296" y={112 + i * 11} width={[34, 48, 26][i]} height="4" rx="2" fill={i === 1 ? c : "rgba(255,255,255,.18)"} />
            <rect x="352" y={112 + i * 11} width="22" height="4" rx="2" fill="rgba(255,255,255,.1)" />
          </g>
        ))}
        <text x="16" y="240" fill="rgba(255,255,255,.3)" fontSize="6" letterSpacing="1.2" fontFamily="monospace">
          EXCEL · PIVOT TABLES · POWER QUERY
        </text>
      </Frame>
    );
  }

  return (
    <Frame accent={accent}>
      <Chrome label="VISION / OBJECT DETECTION" />
      <rect x="16" y="38" width="252" height="164" rx="6" fill="rgba(86,139,255,.04)" stroke="rgba(255,255,255,.09)" />
      {[0, 1, 2, 3].map((i) => (
        <line key={`h${i}`} x1="16" y1={38 + (i + 1) * 32.8} x2="268" y2={38 + (i + 1) * 32.8} stroke="rgba(255,255,255,.045)" />
      ))}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <line key={`v${i}`} x1={16 + (i + 1) * 42} y1="38" x2={16 + (i + 1) * 42} y2="202" stroke="rgba(255,255,255,.045)" />
      ))}
      <rect x="52" y="76" width="66" height="58" rx="4" fill="none" stroke={B} strokeWidth="1.5" />
      <rect x="52" y="70" width="40" height="8" fill={B} opacity=".85" />
      <text x="55" y="76.5" fill="#05080D" fontSize="5.5" fontFamily="monospace">
        OBJECT 0.94
      </text>
      <rect x="150" y="112" width="52" height="44" rx="4" fill="none" stroke={c} strokeWidth="1.4" />
      <rect x="150" y="106" width="34" height="8" fill={c} opacity=".85" />
      <text x="153" y="112.5" fill="#05080D" fontSize="5.5" fontFamily="monospace">
        IOT 0.88
      </text>
      <line x1="118" y1="105" x2="150" y2="122" stroke="rgba(255,255,255,.25)" strokeDasharray="2 3" />

      <circle cx="330" cy="104" r="52" fill="none" stroke="rgba(86,139,255,.18)" />
      <circle cx="330" cy="104" r="34" fill="none" stroke="rgba(86,139,255,.28)" />
      <circle cx="330" cy="104" r="16" fill="none" stroke="rgba(86,139,255,.4)" />
      <path d="M330 104 L330 52 A52 52 0 0 1 375 78 Z" fill={B} opacity=".14" />
      <line x1="330" y1="104" x2="330" y2="56" stroke={B} strokeWidth="1.4" opacity=".8" />
      <circle cx="302" cy="88" r="2" fill={c} />
      <circle cx="352" cy="126" r="2" fill={c} opacity=".7" />

      <text x="286" y="186" fill="rgba(255,255,255,.4)" fontSize="6" letterSpacing="1.2" fontFamily="monospace">
        OPENCV · PYTHON
      </text>
      <text x="286" y="198" fill="rgba(255,255,255,.28)" fontSize="6" letterSpacing="1.2" fontFamily="monospace">
        IOT SENSOR FEED
      </text>
      <text x="16" y="228" fill="rgba(255,255,255,.3)" fontSize="6" letterSpacing="1.2" fontFamily="monospace">
        REAL-TIME DETECTION PROTOTYPE
      </text>
    </Frame>
  );
}
