import ProductCard from "./ProductCard";
import TechScene from "./TechScene";
import { PRODUCTS } from "./products";

export default function About() {
  return (
    <section id="about" className="relative isolate py-24 sm:py-32" aria-labelledby="about-title">
      <TechScene />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="reveal max-w-2xl">
          <p className="eyebrow">Our projects</p>
          <h2 id="about-title" className="section-title">What we&apos;re building.</h2>
          <p className="mt-4 text-lg leading-relaxed text-slate-600 dark:text-slate-400">
            Apps for phones, desktops, browsers and AI agents.
          </p>
        </div>

        <ul role="list" className="mt-12 grid grid-cols-1 items-start gap-5 md:grid-cols-2 lg:grid-cols-6 lg:gap-6">
          {PRODUCTS.map((product, i) => (
            <ProductCard key={product.id} product={product} wide={i < 2} />
          ))}
        </ul>
      </div>
    </section>
  );
}
