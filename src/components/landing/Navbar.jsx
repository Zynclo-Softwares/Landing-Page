import { lazy, Suspense, useState } from "react";
import { createPortal } from "react-dom";
import { Zap } from "lucide-react";
import { Link } from "react-router-dom";
import ThemeToggle from "../theme/ThemeToggle";
import Logo from "./Logo";
import MusicToggle from "./MusicToggle";

// Flip to true for the next beta to show "Become a Tester". The popup loads on first open.
const WAITLIST_OPEN = false;
const WaitlistPopup = lazy(() => import("./WaitlistPopup"));

export default function Navbar() {
  const [waitlist, setWaitlist] = useState({ loaded: false, open: false });

  return (
    <header className="site-header">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5 sm:px-8">
        <Link to="/" className="rounded-lg">
          <Logo />
        </Link>

        <div className="flex items-center sm:gap-2">
          <nav aria-label="Primary">
            <ul role="list" className="flex items-center">
              <li><a href="#about" className="nav-link">Work</a></li>
              <li><a href="#support" className="nav-link">Support</a></li>
            </ul>
          </nav>
          {WAITLIST_OPEN && (
            <button type="button" className="button button-primary !min-h-9 !px-4 !py-1.5 text-xs" onClick={() => setWaitlist({ loaded: true, open: true })}>
              <Zap className="h-3.5 w-3.5" aria-hidden="true" />
              Become a Tester
            </button>
          )}
          <div className="flex items-center">
            <MusicToggle />
            <ThemeToggle />
          </div>
        </div>
      </div>

      {waitlist.loaded &&
        createPortal(
          <Suspense fallback={null}>
            <WaitlistPopup open={waitlist.open} onClose={() => setWaitlist({ loaded: true, open: false })} />
          </Suspense>,
          document.body
        )}
    </header>
  );
}
