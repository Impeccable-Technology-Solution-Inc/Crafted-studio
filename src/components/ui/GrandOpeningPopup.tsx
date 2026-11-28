"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { grandOpening, site } from "@/lib/site";
import styles from "./GrandOpeningPopup.module.css";

/** Once closed, it stays closed for the rest of the visit. */
const DISMISS_KEY = "crafted:grand-opening-dismissed";
/** Lets the preloader clear and the hero settle before the invite arrives. */
const OPEN_DELAY_MS = 1800;
/** Matches the exit transition in the stylesheet. */
const CLOSE_MS = 350;

/**
 * Grand-opening announcement, shown once per visit until `grandOpening.endsAt`.
 *
 * Everything that decides whether to show it — the clock, sessionStorage — only
 * exists in the browser, so the server renders nothing and the dialog mounts
 * after hydration. That keeps the static pages identical to before and means no
 * crawler or link preview ever sees it.
 */
export default function GrandOpeningPopup() {
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const [isToday, setIsToday] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const now = Date.now();
    if (now >= Date.parse(grandOpening.endsAt)) return;
    try {
      if (sessionStorage.getItem(DISMISS_KEY)) return;
    } catch {
      // Storage blocked (private mode, strict settings): just show it.
    }

    const t = setTimeout(() => {
      returnFocusRef.current = document.activeElement as HTMLElement | null;
      setIsToday(now >= Date.parse(grandOpening.startsAt));
      setMounted(true);
      // Next frame, so the entry transition has a starting state to run from.
      requestAnimationFrame(() => setVisible(true));
    }, OPEN_DELAY_MS);
    return () => clearTimeout(t);
  }, []);

  const close = useCallback(() => {
    setVisible(false);
    try {
      sessionStorage.setItem(DISMISS_KEY, "1");
    } catch {
      /* see above */
    }
    setTimeout(() => {
      setMounted(false);
      returnFocusRef.current?.focus?.();
    }, CLOSE_MS);
  }, []);

  // Focus the dialog, close on Escape, and keep Tab inside while it is open.
  useEffect(() => {
    if (!mounted) return;
    const dialog = dialogRef.current;
    dialog?.querySelector<HTMLElement>("[data-autofocus]")?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
        return;
      }
      if (e.key !== "Tab" || !dialog) return;
      const items = dialog.querySelectorAll<HTMLElement>("a[href], button");
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = prevOverflow;
    };
  }, [mounted, close]);

  if (!mounted) return null;

  const g = grandOpening;

  return (
    <div
      className={`${styles.overlay} ${visible ? styles.open : ""}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
      // Lenis would otherwise turn wheel events over the dialog into page scroll.
      data-lenis-prevent
    >
      <div
        ref={dialogRef}
        className={styles.card}
        role="dialog"
        aria-modal="true"
        aria-labelledby="grand-opening-title"
        aria-describedby="grand-opening-body"
      >
        <button
          type="button"
          className={styles.close}
          onClick={close}
          aria-label="Close announcement"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>

        <div className={styles.photo} aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element -- decorative, already cached by the gallery */}
          <img src="/images/gallery/shop-1.jpg" alt="" />
          <div className={styles.seal}>
            <span className={styles.sealSmall}>Est.</span>
            <span className={styles.sealYear}>2026</span>
          </div>
        </div>

        <div className={styles.content}>
          <span className={styles.corner} data-pos="tl" />
          <span className={styles.corner} data-pos="tr" />
          <span className={styles.corner} data-pos="bl" />
          <span className={styles.corner} data-pos="br" />

          {/* eslint-disable-next-line @next/next/no-img-element -- tiny logo mark */}
          <img className={styles.mark} src="/images/logo-mark.webp" alt="" aria-hidden="true" />

          <p className={styles.eyebrow}>{isToday ? "Open Today · You're Invited" : "You're Invited"}</p>

          <h2 id="grand-opening-title" className={styles.title}>
            Grand <em>Opening</em>
          </h2>

          <div className={styles.rule} aria-hidden="true">
            <span />
            <i />
            <span />
          </div>

          <div className={styles.ticket}>
            <div className={styles.ticketSide}>
              <span className={styles.label}>{isToday ? "Today" : "This"}</span>
              <span className={styles.value}>{g.weekday}</span>
            </div>
            <div className={styles.ticketDate}>
              <span className={styles.day}>{g.day}</span>
              <span className={styles.month}>{g.month}</span>
            </div>
            <div className={styles.ticketSide}>
              <span className={styles.label}>Doors</span>
              <span className={styles.value}>{g.hours}</span>
            </div>
          </div>

          <p id="grand-opening-body" className={styles.body}>
            {g.body}
          </p>

          <p className={styles.address}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" />
              <circle cx="12" cy="9.5" r="2.5" />
            </svg>
            {site.address.line1}, {site.address.line2}
          </p>

          <div className={styles.actions}>
            <a
              className={`btn-main fx-slide ${styles.primary}`}
              data-hover="Book Now"
              href={site.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-autofocus
            >
              <span>Book Your Chair</span>
            </a>
            <a
              className={styles.secondary}
              href={g.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Get Directions
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
