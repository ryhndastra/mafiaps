const LEFT_UPWARD_STEPS = [
  { x: 42, y: 1030, r: -82, side: "l" },
  { x: 74, y: 968, r: -78, side: "r" },
  { x: 48, y: 902, r: -86, side: "l" },
  { x: 78, y: 838, r: -92, side: "r" },
  { x: 46, y: 772, r: -96, side: "l" },
  { x: 72, y: 706, r: -98, side: "r" },
  { x: 38, y: 640, r: -92, side: "l" },
  { x: 68, y: 574, r: -86, side: "r" },
  { x: 40, y: 508, r: -80, side: "l" },
  { x: 72, y: 442, r: -78, side: "r" },
  { x: 46, y: 376, r: -84, side: "l" },
  { x: 76, y: 310, r: -90, side: "r" },
  { x: 44, y: 244, r: -94, side: "l" },
  { x: 72, y: 178, r: -90, side: "r" },
  { x: 44, y: 112, r: -86, side: "l" },
  { x: 70, y: 48, r: -82, side: "r" },
];

const RIGHT_UPWARD_STEPS = [
  { x: 76, y: 880, r: -98, side: "r" },
  { x: 46, y: 816, r: -102, side: "l" },
  { x: 74, y: 750, r: -94, side: "r" },
  { x: 44, y: 684, r: -88, side: "l" },
  { x: 76, y: 618, r: -84, side: "r" },
  { x: 48, y: 552, r: -88, side: "l" },
  { x: 78, y: 486, r: -94, side: "r" },
  { x: 46, y: 420, r: -98, side: "l" },
  { x: 74, y: 354, r: -94, side: "r" },
  { x: 44, y: 288, r: -88, side: "l" },
  { x: 74, y: 222, r: -84, side: "r" },
  { x: 48, y: 156, r: -88, side: "l" },
  { x: 74, y: 90, r: -92, side: "r" },
  { x: 48, y: 28, r: -90, side: "l" },
];

const BOTTOM_PRINTS = [
  { x: 175, y: 170, r: -16 },
  { x: 222, y: 156, r: -12 },
  { x: 266, y: 168, r: -8 },
  { x: 314, y: 152, r: -4 },
  { x: 360, y: 162, r: 4 },
  { x: 408, y: 148, r: 8 },
  { x: 454, y: 158, r: 10 },
  { x: 1015, y: 166, r: -12 },
  { x: 1062, y: 152, r: -16 },
  { x: 1108, y: 160, r: -18 },
  { x: 1152, y: 144, r: -22 },
  { x: 1196, y: 150, r: -20 },
  { x: 1242, y: 134, r: -16 },
];

function BootPrint({
  x,
  y,
  r,
  fillId,
  scale = 1,
}: {
  x: number;
  y: number;
  r: number;
  fillId: string;
  scale?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${scale})`}>
      <ellipse cx="0.5" cy="2.6" rx="13.5" ry="6.4" fill="#ffffff" fillOpacity="0.95" />
      <ellipse cx="3.2" cy="0" rx="8.8" ry="5.1" fill={`url(#${fillId})`} />
      <ellipse cx="-8.2" cy="0.4" rx="4.6" ry="4.1" fill={`url(#${fillId})`} />
      <path
        d="M-1,-3.8 C4,-4.4 9,-3 11,0"
        fill="none"
        stroke="#5a9bc2"
        strokeOpacity="0.35"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </g>
  );
}

function FrostCrystal({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g
      transform={`translate(${x} ${y}) scale(${scale})`}
      stroke="#6eb4da"
      strokeWidth="2.2"
      strokeLinecap="round"
      fill="none"
      opacity="0.65"
    >
      <line x1="0" y1="-16" x2="0" y2="16" />
      <line x1="-13.8" y1="-8" x2="13.8" y2="8" />
      <line x1="-13.8" y1="8" x2="13.8" y2="-8" />
      <path d="M-4,-11 L0,-7 L4,-11 M-4,11 L0,7 L4,11" />
      <circle cx="0" cy="0" r="3" fill="#ffffff" stroke="#6eb4da" strokeWidth="1.6" />
    </g>
  );
}

export function SnowfieldBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      <div
        className="absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 35%, rgba(255,255,255,0.95) 1.2px, transparent 1.8px), radial-gradient(circle at 75% 65%, rgba(255,255,255,0.9) 1.4px, transparent 2px), radial-gradient(circle at 48% 18%, rgba(126,192,227,0.4) 1.1px, transparent 1.7px)",
          backgroundSize: "110px 110px, 150px 150px, 90px 90px",
        }}
      />

      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        className="snow-contours absolute inset-0 h-full w-full will-change-transform"
      >
        <path
          d="M-60,150 C240,85 480,215 820,145 C1120,82 1280,190 1500,130"
          fill="none"
          stroke="#9cd0ec"
          strokeOpacity="0.42"
          strokeWidth="1.5"
          strokeDasharray="6 10"
        />
        <path
          d="M-40,360 C280,295 540,425 890,348 C1170,286 1310,390 1500,335"
          fill="none"
          stroke="#ffffff"
          strokeOpacity="0.88"
          strokeWidth="2.5"
        />
        <path
          d="M-40,364 C280,299 540,429 890,352 C1170,290 1310,394 1500,339"
          fill="none"
          stroke="#a6d6f0"
          strokeOpacity="0.38"
          strokeWidth="1.5"
        />
        <path
          d="M-60,590 C220,520 520,650 860,575 C1140,515 1300,618 1500,565"
          fill="none"
          stroke="#9cd0ec"
          strokeOpacity="0.38"
          strokeWidth="1.5"
          strokeDasharray="5 12"
        />
      </svg>

      <svg
        viewBox="0 0 120 1100"
        preserveAspectRatio="xMidYMin meet"
        className="snow-footprints hidden md:block absolute top-0 left-[3%] lg:left-[7%] xl:left-[10%] h-full w-28 lg:w-32 will-change-transform"
      >
        <defs>
          <linearGradient id="leftBootGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#65a6cc" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#a7d4ee" stopOpacity="0.42" />
          </linearGradient>
        </defs>
        {LEFT_UPWARD_STEPS.map((fp, idx) => (
          <BootPrint
            key={`l-${idx}`}
            x={fp.x}
            y={fp.y}
            r={fp.r}
            fillId="leftBootGrad"
            scale={1.15}
          />
        ))}
        <FrostCrystal x={24} y={295} scale={0.85} />
        <FrostCrystal x={94} y={620} scale={0.7} />
      </svg>

      <svg
        viewBox="0 0 120 1100"
        preserveAspectRatio="xMidYMin meet"
        className="snow-footprints hidden md:block absolute top-0 right-[3%] lg:right-[7%] xl:right-[10%] h-full w-28 lg:w-32 will-change-transform"
      >
        <defs>
          <linearGradient id="rightBootGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#65a6cc" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#a7d4ee" stopOpacity="0.42" />
          </linearGradient>
        </defs>
        {RIGHT_UPWARD_STEPS.map((fp, idx) => (
          <BootPrint
            key={`r-${idx}`}
            x={fp.x}
            y={fp.y}
            r={fp.r}
            fillId="rightBootGrad"
            scale={1.15}
          />
        ))}
        <FrostCrystal x={92} y={195} scale={0.9} />
        <FrostCrystal x={26} y={515} scale={0.72} />
      </svg>

      <svg
        viewBox="0 0 1440 360"
        preserveAspectRatio="none"
        className="snow-layer-far absolute inset-x-0 bottom-20 h-64 w-full sm:h-80 will-change-transform"
      >
        <defs>
          <linearGradient id="snowFarGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.92" />
            <stop offset="45%" stopColor="#d9effc" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#c4e5f8" stopOpacity="0.7" />
          </linearGradient>
        </defs>
        <path
          d="M0,190 C190,110 380,155 580,125 C790,92 980,175 1190,120 C1310,90 1390,115 1440,130 L1440,360 L0,360 Z"
          fill="url(#snowFarGrad)"
        />
      </svg>

      <svg
        viewBox="0 0 1440 340"
        preserveAspectRatio="none"
        className="snow-layer-mid absolute inset-x-0 bottom-8 h-56 w-full sm:h-72 will-change-transform"
      >
        <defs>
          <linearGradient id="snowMidGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="42%" stopColor="#e8f6fe" />
            <stop offset="100%" stopColor="#cde8f9" />
          </linearGradient>
          <linearGradient id="snowRidgeShadow" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#b2d9f0" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#e9f6fd" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M0,170 C210,118 390,210 640,150 C880,92 1080,196 1290,142 C1365,124 1412,132 1440,145 L1440,340 L0,340 Z"
          fill="url(#snowMidGrad)"
        />
        <path
          d="M0,178 C180,140 350,218 610,168 C470,224 230,228 0,218 Z"
          fill="url(#snowRidgeShadow)"
        />
        <path
          d="M840,142 C1020,116 1180,194 1440,158 L1440,210 C1190,228 1000,178 840,142 Z"
          fill="url(#snowRidgeShadow)"
        />
      </svg>

      <svg
        viewBox="0 0 1440 240"
        preserveAspectRatio="none"
        className="snow-layer-near absolute inset-x-0 bottom-0 h-44 w-full sm:h-52 will-change-transform"
      >
        <defs>
          <linearGradient id="snowNearGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="55%" stopColor="#eff9ff" />
            <stop offset="100%" stopColor="#e9f6fd" />
          </linearGradient>
          <linearGradient id="footprintIndent" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#77b3d6" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#bddff3" stopOpacity="0.38" />
          </linearGradient>
        </defs>

        <path
          d="M0,104 C180,58 340,112 560,92 C790,70 1010,124 1230,78 C1330,58 1398,74 1440,86 L1440,240 L0,240 Z"
          fill="url(#snowNearGrad)"
        />
        <path
          d="M0,104 C180,58 340,112 560,92 C790,70 1010,124 1230,78 C1330,58 1398,74 1440,86"
          fill="none"
          stroke="#ffffff"
          strokeWidth="3"
        />

        <g className="snow-footprints">
          {BOTTOM_PRINTS.map((fp, idx) => (
            <BootPrint key={`bt-${idx}`} x={fp.x} y={fp.y} r={fp.r} fillId="footprintIndent" />
          ))}
        </g>
      </svg>

      <svg
        viewBox="0 0 180 220"
        className="snow-snowman hidden lg:block absolute bottom-10 left-5 xl:left-12 h-44 w-36 xl:h-52 xl:w-44 drop-shadow-[0_14px_20px_rgba(8,51,74,0.14)] will-change-transform"
      >
        <defs>
          <radialGradient id="snowball3d" cx="35%" cy="30%" r="68%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="62%" stopColor="#eef8fe" />
            <stop offset="100%" stopColor="#bddff3" />
          </radialGradient>
        </defs>

        <ellipse cx="90" cy="204" rx="54" ry="10" fill="#9bc7e2" fillOpacity="0.45" />
        <path
          d="M52,126 L18,108 M28,113 L20,98 M32,115 L14,120"
          stroke="#6b4b38"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M128,126 L160,104 M150,111 L162,96 M146,113 L164,116"
          stroke="#6b4b38"
          strokeWidth="4"
          strokeLinecap="round"
        />

        <circle cx="90" cy="166" r="42" fill="url(#snowball3d)" />
        <circle cx="90" cy="116" r="31" fill="url(#snowball3d)" />
        <circle cx="90" cy="72" r="22" fill="url(#snowball3d)" />

        <path
          d="M66,90 C78,98 102,98 114,90 C116,96 114,102 108,104 C96,108 84,108 72,104 C66,102 64,96 66,90 Z"
          fill="#c9363e"
        />
        <path d="M78,94 L84,95 L83,106 L77,105 Z" fill="#eab308" />
        <path d="M96,95 L102,94 L103,105 L97,106 Z" fill="#0d9488" />
        <path d="M99,101 L111,100 L116,130 L103,132 Z" fill="#c9363e" />
        <path d="M101,111 L113,110 L114,117 L102,118 Z" fill="#eab308" />
        <path d="M102,122 L115,121 L116,127 L103,128 Z" fill="#0d9488" />

        <circle cx="90" cy="118" r="3.4" fill="#1e293b" />
        <circle cx="90" cy="132" r="3.6" fill="#1e293b" />
        <circle cx="90" cy="154" r="3.8" fill="#1e293b" />

        <circle cx="82" cy="67" r="2.7" fill="#0f172a" />
        <circle cx="98" cy="67" r="2.7" fill="#0f172a" />
        <path d="M90,72 L110,76 L90,79 Z" fill="#f97316" />
        <path
          d="M81,82 C85,86 95,86 99,82"
          fill="none"
          stroke="#1e293b"
          strokeWidth="2.2"
          strokeLinecap="round"
        />

        <ellipse cx="90" cy="52" rx="34" ry="6.5" fill="#1e293b" />
        <path
          d="M68,51 L73,27 C80,24 100,24 107,27 L112,51 Z"
          fill="#26364d"
        />
        <path d="M69,44 L111,44 L112,49 L68,49 Z" fill="#eab308" />
        <path
          d="M74,28 C82,25 95,25 104,28 C98,31 82,31 74,28 Z"
          fill="#ffffff"
          fillOpacity="0.9"
        />
      </svg>

      <svg
        viewBox="0 0 140 170"
        className="snow-snowman hidden lg:block absolute bottom-12 right-6 xl:right-14 h-36 w-32 xl:h-44 xl:w-36 drop-shadow-[0_12px_18px_rgba(8,51,74,0.12)] will-change-transform"
      >
        <ellipse cx="70" cy="156" rx="44" ry="8" fill="#9bc7e2" fillOpacity="0.4" />
        <rect x="64" y="132" width="12" height="24" rx="2" fill="#6b4b38" />
        <path d="M70,18 L112,78 L28,78 Z" fill="#2c647e" />
        <path d="M70,48 L120,112 L20,112 Z" fill="#23546b" />
        <path d="M70,78 L126,140 L14,140 Z" fill="#1d465a" />
        <path d="M70,18 L92,50 C82,56 76,48 70,54 C62,48 56,55 48,50 Z" fill="#ffffff" />
        <path d="M70,48 L96,82 C85,88 78,80 70,86 C60,80 54,87 44,82 Z" fill="#f0f9ff" />
        <path d="M70,78 L100,112 C88,118 80,110 70,116 C58,110 50,117 40,112 Z" fill="#e8f6fe" />
      </svg>
    </div>
  );
}
