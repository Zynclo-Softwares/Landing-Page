// [icon, size px, start tilt, position]
// Wide screens: icons fill the gutters beside the cards and the space next to the heading.
const WIDE = [
  ["javascript", 54, -8, { left: "2%", top: "5%" }],
  ["swift", 50, -4, { left: "60%", top: "4%" }],
  ["python", 60, 10, { left: "73%", top: "9%" }],
  ["docker", 66, -5, { left: "86%", top: "4%" }],
  ["go", 72, 6, { left: "93%", top: "15%" }],
  ["cpp", 60, 7, { left: "3%", top: "19%" }],
  ["rust", 60, 8, { left: "94%", top: "29%" }],
  ["typescript", 54, -10, { left: "1%", top: "33%" }],
  ["html", 54, 9, { left: "93.5%", top: "43%" }],
  ["react", 64, 12, { left: "2.5%", top: "46%" }],
  ["css", 54, -7, { left: "95%", top: "57%" }],
  ["graphql", 56, 5, { left: "1%", top: "60%" }],
  ["redis", 56, -9, { left: "93.5%", top: "70%" }],
  ["node", 58, 10, { left: "3%", top: "73%" }],
  ["kotlin", 48, -6, { left: "95%", top: "84%" }],
  ["vite", 58, 5, { left: "1.5%", top: "87%" }],
  ["github", 52, -3, { left: "24%", top: "95%" }],
  ["dart", 50, 8, { left: "68%", top: "95%" }],
];

// Smaller screens: cards fill the width, so icons use the free space above and below them.
const COMPACT = [
  ["javascript", 34, -8, { left: "5%", top: 26 }],
  ["react", 40, 12, { left: "27%", top: 34 }],
  ["python", 36, 10, { left: "50%", top: 22 }],
  ["docker", 42, -5, { left: "70%", top: 40 }],
  ["rust", 36, 8, { left: "88%", top: 24 }],
  ["typescript", 34, -10, { left: "6%", bottom: 30 }],
  ["swift", 34, 6, { left: "28%", bottom: 24 }],
  ["go", 46, 4, { left: "48%", bottom: 26 }],
  ["github", 36, -3, { left: "71%", bottom: 22 }],
  ["node", 36, 10, { left: "88%", bottom: 32 }],
];

function Icons({ items, className }) {
  return (
    <div className={className}>
      {items.map(([icon, size, tilt, position], i) => (
        <span key={icon} className="tech-icon" style={{ ...position, rotate: `${tilt}deg` }}>
          <svg className="float" width={size} height={size} style={{ animationDelay: `${i * -1.7}s` }}>
            <use href={`/assets/tech-icons.svg#${icon}`} />
          </svg>
        </span>
      ))}
    </div>
  );
}

/** Decorative developer icons behind the product cards. Motion is CSS only. */
export default function TechScene() {
  return (
    <div className="scene" aria-hidden="true">
      <Icons items={WIDE} className="hidden xl:block" />
      <Icons items={COMPACT} className="xl:hidden" />
    </div>
  );
}
