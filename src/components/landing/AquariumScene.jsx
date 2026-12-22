// Decorative aquarium behind the support form. Every position is fixed, so the
// prerendered HTML matches the browser. All motion is CSS, on transform and opacity.

const COLORS = {
  orange: "text-orange-500 dark:text-orange-400",
  cyan: "text-cyan-600 dark:text-cyan-400",
  violet: "text-violet-500 dark:text-violet-400",
  rose: "text-rose-500 dark:text-rose-400",
  amber: "text-amber-500 dark:text-amber-300",
  indigo: "text-indigo-500 dark:text-indigo-400",
  emerald: "text-emerald-600 dark:text-emerald-400",
};

const DESKTOP = "hidden md:block";

// kind, colour, width px, top %, seconds to cross, head start s, swims left, resting spot vw, visibility
const SWIMMERS = [
  ["whale", "indigo", 320, 7, 95, 30, true, 66, ""],
  ["turtle", "emerald", 120, 50, 64, 14, false, 7, ""],
  ["reef", "orange", 66, 17, 34, 9, false, 13, ""],
  ["reef", "rose", 50, 35, 41, 30, true, 82, DESKTOP],
  ["reef", "amber", 58, 68, 37, 21, true, 88, DESKTOP],
  ["reef", "cyan", 44, 80, 30, 5, false, 17, ""],
  ["angel", "violet", 58, 27, 46, 34, false, 20, DESKTOP],
  ["angel", "amber", 50, 60, 52, 12, true, 78, DESKTOP],
  ["angel", "rose", 44, 84, 48, 38, true, 72, ""],
  ["reef", "orange", 48, 77, 33, 17, true, 63, ""],
  ["reef", "violet", 54, 57, 39, 3, false, 24, DESKTOP],
  ["reef", "rose", 40, 88, 36, 25, false, 47, ""],
  ["reef", "amber", 46, 10, 43, 20, false, 27, DESKTOP],
  ["angel", "cyan", 54, 40, 50, 22, true, 91, DESKTOP],
  ["angel", "orange", 46, 72, 44, 29, false, 28, DESKTOP],
  // Small schools that cross together.
  ["slim", "cyan", 38, 41, 27, 12, false, 9, ""],
  ["slim", "cyan", 32, 43.5, 27, 11, false, 6, ""],
  ["slim", "cyan", 36, 45, 27, 12.8, false, 12, DESKTOP],
  ["slim", "cyan", 30, 39.5, 27, 10.4, false, 4, DESKTOP],
  ["slim", "cyan", 34, 47, 27, 11.4, false, 8, DESKTOP],
  ["slim", "violet", 34, 73, 31, 24, true, 90, DESKTOP],
  ["slim", "violet", 30, 75, 31, 23, true, 93, DESKTOP],
  ["slim", "violet", 36, 76.5, 31, 24.6, true, 87, ""],
  ["slim", "rose", 32, 22, 29, 20, true, 84, DESKTOP],
  ["slim", "rose", 28, 24, 29, 19.2, true, 87, DESKTOP],
  ["slim", "rose", 34, 25.5, 29, 20.8, true, 81, DESKTOP],
  ["slim", "emerald", 32, 82, 28, 8, false, 38, ""],
  ["slim", "emerald", 28, 83.5, 28, 7.2, false, 34, ""],
  ["slim", "emerald", 34, 85, 28, 8.8, false, 42, ""],
];

// colour, width px, left %, top %, delay s, visibility
const JELLYFISH = [
  ["violet", 74, 7, 24, 0, ""],
  ["rose", 52, 17, 52, -5, DESKTOP],
  ["cyan", 60, 87, 44, -9, DESKTOP],
  ["indigo", 44, 78, 16, -3, DESKTOP],
  ["violet", 40, 93, 70, -7, DESKTOP],
];

// left %, size px, seconds to rise, head start s
const BUBBLES = [
  [3, 10, 15, 2], [6, 18, 19, 11], [9, 7, 12, 6], [13, 13, 17, 14], [18, 9, 14, 3], [22, 22, 22, 18],
  [28, 8, 13, 9], [35, 12, 18, 5], [44, 7, 15, 12], [52, 14, 20, 1], [60, 8, 14, 7], [67, 11, 16, 13],
  [73, 24, 23, 16], [78, 9, 13, 4], [83, 15, 18, 10], [87, 7, 12, 8], [91, 19, 20, 15], [94, 10, 14, 0], [97, 13, 17, 12],
];

// left %, height px, delay s, visibility
const SEAWEED = [
  [1, 150, 0, ""], [3.2, 210, -2, ""], [5.4, 130, -4, ""], [21, 120, -1, DESKTOP], [22.8, 170, -3, DESKTOP],
  [39, 90, -2.5, DESKTOP], [63, 100, -1.5, DESKTOP], [76, 160, -3.5, DESKTOP], [77.8, 115, -0.5, DESKTOP], [93, 140, -2, ""], [95, 200, -4.5, ""], [97.2, 150, -1, ""],
];

const SPRITES = {
  reef: {
    box: "0 0 64 36",
    art: (
      <>
        <path className="tail" style={{ transformOrigin: "18px 18px" }} d="M19 18 3 7C7 14 7 22 3 29Z" />
        <path d="M31 8C35 1 44 1 47 8" />
        <path d="M59 18C51 5 31 3 17 18C31 33 51 31 59 18Z" />
        <path d="M31 9.5C35 15 35 21 31 26.5M40 7.5C44 14 44 22 40 28.5" />
        <circle className="eye" cx="50" cy="15" r="1.7" />
      </>
    ),
  },
  angel: {
    box: "0 0 56 64",
    art: (
      <>
        <path className="tail" style={{ transformOrigin: "16px 32px" }} d="M17 32 3 23C7 29 7 35 3 41Z" />
        <path d="M37 21C31 8 20 3 12 2C18 10 22 18 23 25Z M37 43C31 56 20 61 12 62C18 54 22 46 23 39Z" />
        <path d="M51 32C43 18 27 18 15 32C27 46 43 46 51 32Z" />
        <path d="M29 22.5C33 28 33 36 29 41.5M37 21.5C41 28 41 36 37 42.5" />
        <circle className="eye" cx="44" cy="29.5" r="1.7" />
      </>
    ),
  },
  slim: {
    box: "0 0 64 24",
    art: (
      <>
        <path className="tail" style={{ transformOrigin: "16px 12px" }} d="M17 12 3 4C7 9 7 15 3 20Z" />
        <path d="M61 12C50 4 28 4 15 12C28 20 50 20 61 12Z" />
        <path d="M25 12H46" />
        <circle className="eye" cx="53" cy="10.5" r="1.6" />
      </>
    ),
  },
  turtle: {
    box: "0 0 96 62",
    art: (
      <>
        <path d="M28 37C24 44 16 47 9 46C14 41 17 37 20 34Z" />
        <path d="M73 31C80 22 92 24 92 31C91 37 80 38 73 35Z" />
        <path d="M20 34C22 14 62 10 74 32C62 42 34 42 20 34Z" />
        <path d="M33 19 40 30 34 38M40 30H56L62 38M56 30 60 18" />
        <path className="flipper" style={{ transformOrigin: "56px 38px" }} d="M61 38C63 50 55 59 44 60C50 52 50 45 50 40Z" />
        <circle className="eye" cx="85" cy="29" r="1.5" />
      </>
    ),
  },
  whale: {
    box: "0 0 220 90",
    art: (
      <>
        <path className="tail" style={{ transformOrigin: "36px 36px" }} d="M32 38C18 34 8 24 4 10C18 14 28 20 34 30C36 22 46 14 58 14C54 26 46 36 32 38Z" />
        <path d="M210 48C200 20 140 8 86 26C58 35 44 40 28 35C34 46 44 54 60 58C100 78 190 78 210 48Z" />
        <path d="M207 54C180 63 140 63 112 56M140 64C136 76 122 84 108 84C116 76 120 68 122 61" />
        <circle className="eye" cx="186" cy="45" r="2" />
      </>
    ),
  },
};

function Swimmer({ item }) {
  const [kind, color, width, top, seconds, start, left, rest, visibility] = item;
  const { box, art } = SPRITES[kind];
  const path = /** @type {import("react").CSSProperties} */ ({ top: `${top}%`, "--rest": `${rest}vw`, "--size": `${width}px`, animationDuration: `${seconds}s`, animationDelay: `${-start}s` });
  return (
    <div
      className={`swimmer ${left ? "swims-left" : ""} ${kind === "whale" ? "opacity-40" : ""} ${COLORS[color]} ${visibility}`}
      style={path}
    >
      <div className="bob" style={{ animationDelay: `${-start / 2}s` }}>
        <svg className={`creature ${left ? "-scale-x-100" : ""}`} width={width} viewBox={box}>{art}</svg>
      </div>
    </div>
  );
}

function Jellyfish({ item }) {
  const [color, width, left, top, delay, visibility] = item;
  const style = { animationDelay: `${delay}s` };
  return (
    <div className={`drift absolute ${COLORS[color]} ${visibility}`} style={{ ...style, left: `${left}%`, top: `${top}%` }}>
      <svg className="creature" width={width} viewBox="0 0 60 92">
        <path className="tentacles" style={style} fill="none" d="M14 33C8 48 20 58 13 76M24 34C18 52 30 62 23 88M36 34C42 52 30 62 37 88M46 33C52 48 40 58 47 76" />
        <g className="bell" style={style}>
          <path d="M6 30C6 10 18 3 30 3C42 3 54 10 54 30C46 35 42 28 36 33C32 36 28 36 24 33C18 28 14 35 6 30Z" />
          <path fill="none" d="M16 20C18 13 23 10 28 9" />
        </g>
      </svg>
    </div>
  );
}

function SeaCactus({ className, height }) {
  return (
    <svg className={`absolute ${className}`} height={height} viewBox="0 0 90 140" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <g stroke="currentColor">
        <path strokeWidth="22" d="M45 140V28" />
        <path strokeWidth="13" d="M45 98H17V66M45 82H73V46" />
      </g>
      <g className="stroke-white/60 dark:stroke-slate-950/50" strokeWidth="1.8" strokeDasharray="1 7">
        <path d="M39 136V26M45 138V22M51 136V26M17 94V66M73 78V46" />
      </g>
      <g className="fill-rose-400" stroke="none">
        <circle cx="41" cy="15" r="4" /><circle cx="49" cy="15" r="4" /><circle cx="45" cy="10" r="4" />
        <circle cx="73" cy="37" r="3.5" />
      </g>
    </svg>
  );
}

function Coral({ className, height }) {
  return (
    <svg className={`absolute ${className}`} height={height} viewBox="0 0 120 100" fill="none" stroke="currentColor" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M60 100V48M60 78C40 76 32 64 32 44M32 58C20 56 14 48 14 36M60 66C80 64 90 54 90 32M90 50C102 48 107 40 107 28M60 50C52 42 48 34 49 18M60 50C68 42 72 32 70 12" />
    </svg>
  );
}

function SeaFloor() {
  return (
    <div className="absolute inset-x-0 bottom-0 h-56">
      {SEAWEED.map(([left, height, delay, visibility]) => (
        <svg key={left} className={`sway absolute bottom-4 text-emerald-600/45 dark:text-emerald-500/40 ${visibility}`} style={{ left: `${left}%`, animationDelay: `${delay}s` }} height={height} viewBox="0 0 30 160" fill="currentColor">
          <path d="M12 160C2 136 22 118 12 94C3 72 21 56 13 34C10 22 13 10 18 0C20 14 24 24 21 38C17 58 29 72 21 96C14 118 28 136 19 160Z" />
        </svg>
      ))}

      <SeaCactus className="bottom-5 left-[9%] text-teal-600 opacity-60 dark:text-teal-500 dark:opacity-50" height={128} />
      <SeaCactus className="bottom-4 left-[14.5%] hidden text-emerald-600 opacity-50 dark:text-emerald-500 dark:opacity-45 md:block" height={84} />
      <SeaCactus className="bottom-5 right-[13%] text-teal-600 opacity-60 dark:text-teal-500 dark:opacity-50" height={108} />
      <Coral className="bottom-3 left-[27%] hidden text-rose-400/50 dark:text-rose-500/40 md:block" height={82} />
      <Coral className="bottom-3 right-[25%] text-orange-400/50 dark:text-orange-500/40" height={70} />
      <Coral className="bottom-3 right-[6.5%] hidden text-violet-400/50 dark:text-violet-500/45 md:block" height={96} />

      <svg className="absolute inset-x-0 bottom-0 h-16 w-full" viewBox="0 0 1440 64" preserveAspectRatio="none">
        <path className="fill-[#f3e2ae] dark:fill-[#10233f]" d="M0 30C180 4 330 10 520 28S900 48 1080 24S1340 8 1440 22V64H0Z" />
        <path className="fill-amber-100 dark:fill-[#0b1a31]" d="M0 46C220 26 420 34 640 46S1060 58 1240 40S1400 34 1440 40V64H0Z" />
      </svg>

      <div className="scuttle absolute bottom-3 left-[34%] text-rose-500 dark:text-rose-400">
        <svg className="creature" width="52" viewBox="0 0 60 40">
          <path fill="none" d="M16 22 6 14M16 26 4 28M17 30 8 37M44 22 54 14M44 26 56 28M43 30 52 37M24 16 22 9M36 16 38 9" />
          <ellipse cx="30" cy="25" rx="14" ry="10" />
          <circle className="eye" cx="22" cy="8" r="1.8" /><circle className="eye" cx="38" cy="8" r="1.8" />
        </svg>
      </div>
      <svg className="creature absolute bottom-2 right-[33%] hidden text-amber-500 dark:text-amber-300 md:block" width="34" viewBox="0 0 48 48">
        <path d="M24 4 29 18 44 18 32 27 37 42 24 33 11 42 16 27 4 18 19 18Z" />
      </svg>
    </div>
  );
}

export default function AquariumScene() {
  return (
    <div className="scene aquarium" aria-hidden="true">
      {[[4, 9], [19, 5], [41, 11], [62, 6], [79, 10]].map(([left, width], i) => (
        <div key={left} className="light-ray" style={{ left: `${left}%`, width: `${width}%`, animationDelay: `${i * -2.6}s` }} />
      ))}
      {SWIMMERS.map((item, i) => <Swimmer key={i} item={item} />)}
      {JELLYFISH.map((item, i) => <Jellyfish key={i} item={item} />)}
      <SeaFloor />
      {BUBBLES.map(([left, size, seconds, start]) => (
        <span key={left} className="bubble" style={{ left: `${left}%`, width: size, height: size, animationDuration: `${seconds}s`, animationDelay: `${-start}s` }} />
      ))}
    </div>
  );
}
