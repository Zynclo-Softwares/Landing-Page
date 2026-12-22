import { ArrowUpRight, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
import ProductIcon from "./ProductIcon";

function ProductLink({ link, product }) {
  const className = link.primary ? "product-link product-link-primary" : "product-link";
  // Several cards have a "Website" link, so the name says which product it opens.
  const context = <span className="sr-only"> for {product}</span>;

  return (
    <a href={link.href} target="_blank" rel="noopener noreferrer" className={className}>
      {link.icon && <link.icon className="h-4 w-4" aria-hidden="true" />}
      {link.label}
      {context}
      <span className="sr-only"> (opens in a new tab)</span>
      <ArrowUpRight className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
    </a>
  );
}

export default function ProductCard({ product, wide }) {
  const { id, name, accent, status, kind, icon, description, features, links, legal } = product;

  return (
    <li className={`reveal flex ${wide ? "lg:col-span-3" : "lg:col-span-2"}`}>
      <article id={id} data-accent={accent} className="product-card" aria-labelledby={`${id}-name`}>
        {/* The minimum height lines up closed cards in a row without stretching them when a neighbour opens. */}
        <div className={`flex flex-col md:min-h-[17.75rem] ${wide ? "lg:min-h-[16.25rem] xl:min-h-[14.5rem]" : "lg:min-h-[20rem] xl:min-h-[17.75rem]"}`}>
          <div className="flex items-start gap-3 sm:gap-4">
            <ProductIcon icon={icon} size={64} lazy className="rounded-2xl ring-1 ring-slate-900/10 dark:ring-white/10" />
            <div className="min-w-0 flex-1">
              <h3 id={`${id}-name`} className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
                {name}
              </h3>
              <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-400">{kind}</p>
              {legal && (
                <ul role="list" className="mt-2 flex flex-wrap gap-1.5">
                  {legal.map((page) => (
                    <li key={page.to}>
                      <Link to={page.to} className="legal-badge">
                        {page.label}<span className="sr-only"> for {name}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <span className="product-status">{status}</span>
          </div>

          <p className="mt-5 leading-relaxed text-slate-700 dark:text-slate-300">{description}</p>

          <div className="mt-auto flex flex-wrap gap-2 pt-6">
            {links.map((link) => (
              <ProductLink key={link.label} link={link} product={name} />
            ))}
          </div>
        </div>

        <details className="product-features">
          <summary>
            Features<span className="sr-only"> of {name}</span>
            <ChevronDown className="product-chevron" aria-hidden="true" />
          </summary>
          <ul role="list" className={`grid gap-x-6 gap-y-3 pb-5 pt-1 text-sm text-slate-600 dark:text-slate-300 ${wide ? "sm:grid-cols-2" : ""}`}>
            {features.map((feature) => (
              <li key={feature.label} className="flex items-start gap-2.5">
                <feature.icon className="product-feature-icon" aria-hidden="true" />
                <span className="leading-snug">
                  {feature.label}
                  {feature.soon && <span className="ml-1.5 font-medium text-[--accent-text]">(coming soon)</span>}
                </span>
              </li>
            ))}
          </ul>
        </details>
      </article>
    </li>
  );
}
