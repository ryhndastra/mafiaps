export function SnowDrift() {
  return (
    <div
      id="global-snow-drift"
      aria-hidden="true"
      className="fixed bottom-0 left-0 right-0 z-30 pointer-events-none select-none leading-none will-change-opacity"
    >
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="block w-full h-12 sm:h-16 md:h-20"
        >
        <path
          d="M0,58 C180,26 360,78 560,48 C760,18 960,74 1160,44 C1290,26 1380,52 1440,38 L1440,120 L0,120 Z"
          className="fill-snow-shadow/55"
        />
        <path
          d="M0,72 C210,42 400,88 610,60 C820,34 1020,82 1220,54 C1330,40 1400,64 1440,52 L1440,120 L0,120 Z"
          className="fill-snow-mid/80"
        />
        <path
          d="M0,84 C160,58 320,96 520,72 C720,48 920,92 1120,68 C1270,50 1370,76 1440,66 L1440,120 L0,120 Z"
          className="fill-snow-crest"
        />
      </svg>
    </div>
  );
}
