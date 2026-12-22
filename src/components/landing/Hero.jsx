import { ArrowDown } from "lucide-react";
import ProductIcon from "./ProductIcon";
import { PRODUCTS } from "./products";

const STARS = [
  [12, 22, 0], [27, 12, 1.6], [44, 18, 3.1], [71, 10, 0.8], [88, 30, 2.4],
  [93, 62, 4], [79, 82, 1.2], [18, 74, 2.9], [6, 48, 3.6], [58, 88, 0.4],
];

/** Decorative line art. All motion is CSS, on transform and opacity only. */
function SpaceScene() {
  return (
    <div className="scene" aria-hidden="true">
      <div className="hero-glow" />
      <div className="hero-grid" />

      {STARS.map(([x, y, delay], i) => (
        <svg key={i} className="twinkle absolute h-3.5 w-3.5 text-indigo-500 dark:text-indigo-400" style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${delay}s` }} viewBox="0 0 16 16" fill="currentColor">
          <path d="M8 1L10.39 6.26H16L11.81 10.37L13.92 15.58L8 11.47L2.08 15.58L4.19 10.37L0 6.26H5.61L8 1Z" />
        </svg>
      ))}

      <svg className="doodle float right-[8%] top-[16%]" width="40" height="66" viewBox="0 0 36 60">
        <ellipse cx="18" cy="28" rx="8" ry="18" />
        <path d="M10 16 Q18 2 26 16Z M10 38 L4 50 L10 46Z M26 38 L32 50 L26 46Z" />
        <circle cx="18" cy="26" r="4" />
      </svg>
      <svg className="doodle float left-[5%] top-[36%] hidden [animation-delay:-4s] md:block" width="76" height="48" viewBox="0 0 64 40">
        <circle cx="32" cy="20" r="14" />
        <ellipse cx="32" cy="20" rx="30" ry="8" />
      </svg>
      <svg className="doodle float bottom-[6%] right-[12%] [animation-delay:-2s] md:bottom-[22%]" width="64" height="37" viewBox="0 0 52 30">
        <ellipse cx="26" cy="20" rx="24" ry="8" />
        <ellipse cx="26" cy="16" rx="12" ry="10" />
      </svg>
      <svg className="doodle float bottom-[14%] left-[10%] hidden [animation-delay:-6s] lg:block" width="78" height="109" viewBox="0 0 100 140">
        <circle cx="50" cy="35" r="25" />
        <ellipse cx="40" cy="25" rx="8" ry="10" />
        <rect x="35" y="58" width="30" height="35" rx="4" />
        <path d="M35 65 15 55M65 65 85 55M40 93V120M60 93V120M50 10V2" />
        <circle cx="15" cy="55" r="4" />
        <circle cx="85" cy="55" r="4" />
        <circle cx="40" cy="125" r="4" />
        <circle cx="60" cy="125" r="4" />
      </svg>
    </div>
  );
}

export default function Hero() {
  return (
    // Anchored from the top, not centred: centred text would move as the rest of the HTML streams in.
    <section className="relative isolate min-h-[min(100svh,58rem)] overflow-hidden pb-16 pt-[clamp(7rem,22svh,13rem)]" aria-labelledby="hero-title">
      <SpaceScene />

      <div className="mx-auto w-full max-w-5xl px-5 text-center sm:px-8">
        <h1 id="hero-title" className="text-[clamp(2.9rem,11.5vw,7rem)] font-bold leading-[0.98] tracking-[-0.045em] text-slate-900 dark:text-slate-50">
          Software that <span className="text-brand-gradient block pb-[0.12em]">surprises.</span>
        </h1>

        <p className="mx-auto mt-5 max-w-xl text-balance text-lg leading-relaxed text-slate-600 dark:text-slate-300 sm:text-xl">
          Zynclo builds creative, one-of-a-kind apps that actually make a difference.
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <a href="#about" className="button button-primary">
            See our work
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </a>
          <a href="#support" className="button button-secondary">Get in touch</a>
        </div>

        <nav aria-label="Products" className="mt-14 sm:mt-20">
          <ul role="list" className="flex flex-wrap justify-center gap-2.5 sm:gap-3">
            {PRODUCTS.map((product) => (
              <li key={product.id}>
                <a href={`#${product.id}`} className="product-chip">
                  <ProductIcon icon={product.icon} size={28} className="rounded-lg" />
                  {product.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
