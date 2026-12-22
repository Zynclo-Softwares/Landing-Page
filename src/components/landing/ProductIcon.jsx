import { Dumbbell } from "lucide-react";

/** App icon at a fixed CSS size. Decorative, because the product name is always next to it. */
export default function ProductIcon({ icon, size, lazy = false, className = "" }) {
  const box = `grid shrink-0 place-items-center overflow-hidden ${className}`;
  const style = { width: size, height: size };

  if (icon.glyph === "tomato") {
    return (
      <span className={`${box} bg-rose-50 dark:bg-rose-500/15`} style={{ ...style, fontSize: size * 0.6, lineHeight: 1 }} aria-hidden="true">
        🍅
      </span>
    );
  }

  if (icon.glyph === "dumbbell") {
    return (
      <span className={`${box} bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400`} style={style} aria-hidden="true">
        <Dumbbell style={{ width: size * 0.58, height: size * 0.58 }} strokeWidth={1.75} />
      </span>
    );
  }

  const image = icon.webp
    ? { src: `${icon.webp}-128.webp`, srcSet: `${icon.webp}-64.webp 64w, ${icon.webp}-128.webp 128w, ${icon.webp}-256.webp 256w`, sizes: `${size}px` }
    : { src: icon.src };

  return (
    <span className={`${box} bg-white`} style={{ ...style, padding: icon.padded ? size * 0.12 : 0 }}>
      <img {...image} alt="" width={size} height={size} loading={lazy ? "lazy" : undefined} decoding="async" className="h-full w-full object-contain" />
    </span>
  );
}
