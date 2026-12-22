import { Link } from "react-router-dom";
import Logo from "./Logo";
import { PRODUCTS } from "./products";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 py-14 dark:border-slate-800">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-[2fr_1fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Creative, one-of-a-kind apps that actually make a difference.
          </p>
        </div>

        <nav aria-labelledby="footer-products">
          <h2 id="footer-products" className="footer-title">Products</h2>
          <ul role="list" className="footer-list">
            {PRODUCTS.map((product) => (
              <li key={product.id}><a href={`#${product.id}`}>{product.name}</a></li>
            ))}
          </ul>
        </nav>

        <nav aria-labelledby="footer-legal">
          <h2 id="footer-legal" className="footer-title">PledgeProof</h2>
          <ul role="list" className="footer-list">
            <li><Link to="/pledgeproof/terms">Terms & Conditions</Link></li>
            <li><Link to="/pledgeproof/privacy">Privacy & Data Deletion</Link></li>
          </ul>
        </nav>

        <div>
          <h2 className="footer-title">Contact</h2>
          <ul role="list" className="footer-list">
            <li><a href="mailto:support@zynclo.com">support@zynclo.com</a></li>
            <li>
              <a href="https://www.linkedin.com/company/zynclo" target="_blank" rel="noopener noreferrer">
                LinkedIn<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
      <p className="mx-auto mt-12 max-w-6xl px-5 text-sm text-slate-600 dark:text-slate-400 sm:px-8">© 2026 Zynclo. All rights reserved.</p>
    </footer>
  );
}
