import { preload } from "react-dom";

import { Countdown } from "@/components/countdown";
import { CurrentYear } from "@/components/current-year";

/** Reopening date and time (Europe/Rome, UTC+1 in winter). Update the label below too. */
const REOPENING = "2027-01-02T00:00:00+01:00";

const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Via+Nicol%C3%B2+dell%27Abate+66%2C+Modena";

export default function MaintenancePage() {
  preload("/assets/goat-maintenance.svg", { as: "image", type: "image/svg+xml" });

  return (
    <>
      <header className="wrap">
        <a className="logo" href="/" aria-label="GoatAI home">
          <img src="/assets/logo.svg" width="178" height="50" alt="GoatAI" />
        </a>
      </header>

      <main className="wrap">
        <figure className="hero">
          <img
            src="/assets/goat-maintenance.svg"
            width="330"
            height="607"
            alt="Drawing of a goat in a hard hat sitting on a stool, sipping coffee while working on a laptop."
          />
        </figure>

        <div className="content">
          <h1>
            Oops! The website is <em>under construction.</em>
          </h1>

          <p className="lede">
            Your favourite goats are rebuilding their paddock*. We’ll open the gate
            again as soon as we’ve digested the Christmas lunch.
          </p>

          <section className="countdown" aria-labelledby="countdown-label">
            <span className="countdown-label" id="countdown-label">
              Back on <time dateTime={REOPENING}>2 January 2027</time>
            </span>
            <Countdown target={REOPENING} />
          </section>

          <div className="notice" role="note">
            <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
              <circle
                cx="10"
                cy="10"
                r="9"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <path
                d="M6 10.3l2.6 2.6L14.2 7.4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <p>
              <strong>Business as usual.</strong>
              Only the website is offline. Our services, projects and support carry on
              without interruption.
            </p>
          </div>

          <div className="contact">
            <a className="card" href="mailto:info@goatai.it">
              <span className="label">Write to us</span>
              <span className="value">info@goatai.it</span>
              <span className="hint">Any question, any time.</span>
            </a>
            <a className="card" href={MAPS_URL} target="_blank" rel="noopener">
              <span className="label">Visit us</span>
              <span className="value">Via Nicolò dell’Abate, 66, Modena</span>
              <span className="hint">The coffee is on us.</span>
            </a>
          </div>
        </div>
      </main>

      <footer className="wrap">
        <div className="footer-inner">
          <p className="footnote">
            <span className="mark">*</span>No goats were harmed (or employed) in this
            rebuild. All work is done by caffeine-fuelled developers.
          </p>
          <p className="copyright">
            © <CurrentYear initial={new Date().getFullYear()} /> GoatAI
          </p>
        </div>
      </footer>
    </>
  );
}
