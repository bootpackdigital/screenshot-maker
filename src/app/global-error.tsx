"use client";

import { useEffect } from "react";
import { Logo } from "./components/Logo";

// Replaces the root layout when it fails, so nothing from layout.tsx (fonts,
// globals.css, Tailwind) is available here. Styles are inline on purpose.
const fontStack =
  'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif';

export default function GlobalError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  const digest =
    typeof error === "object" &&
    error !== null &&
    "digest" in error &&
    typeof error.digest === "string"
      ? error.digest
      : undefined;

  return (
    <html lang="en">
      <head>
        <title>Something went wrong | Screenshot Maker</title>
        <style>{`
          :root {
            color-scheme: light dark;
            --ge-bg: radial-gradient(circle at 15% 0%, #e0e7ff 0, transparent 32%), radial-gradient(circle at 80% 8%, #dbeafe 0, transparent 29%), #f7f7fb;
            --ge-text: #020617;
            --ge-muted: #475569;
            --ge-subtle: #64748b;
            --ge-card-bg: #ffffff;
            --ge-card-border: #e2e8f0;
            --ge-card-shadow: 0 25px 50px -12px rgba(30, 27, 75, 0.12);
            --ge-logo: #4f46e5;
            --ge-primary-bg: #4f46e5;
            --ge-secondary-bg: #ffffff;
            --ge-secondary-border: #cbd5e1;
            --ge-secondary-text: #334155;
          }
          @media (prefers-color-scheme: dark) {
            :root {
              --ge-bg: radial-gradient(circle at 15% 0%, rgba(99, 102, 241, 0.16) 0, transparent 32%), radial-gradient(circle at 80% 8%, rgba(59, 130, 246, 0.12) 0, transparent 29%), #020617;
              --ge-text: #ffffff;
              --ge-muted: #cbd5e1;
              --ge-subtle: #94a3b8;
              --ge-card-bg: #0f172a;
              --ge-card-border: rgba(255, 255, 255, 0.08);
              --ge-card-shadow: none;
              --ge-logo: #818cf8;
              --ge-secondary-bg: rgba(255, 255, 255, 0.05);
              --ge-secondary-border: rgba(255, 255, 255, 0.15);
              --ge-secondary-text: #e2e8f0;
            }
          }
        `}</style>
      </head>
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "24px",
          boxSizing: "border-box",
          fontFamily: fontStack,
          color: "var(--ge-text)",
          background: "var(--ge-bg)",
          WebkitFontSmoothing: "antialiased",
        }}
      >
        <main
          style={{
            width: "100%",
            maxWidth: "32rem",
            background: "var(--ge-card-bg)",
            border: "1px solid var(--ge-card-border)",
            borderRadius: "1.5rem",
            padding: "2rem",
            boxShadow: "var(--ge-card-shadow)",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
              fontWeight: 600,
            }}
          >
            <span
              style={{
                display: "block",
                width: 36,
                height: 36,
                color: "var(--ge-logo)",
              }}
            >
              <Logo />
            </span>
            <span>Screenshot Maker</span>
          </div>
          <h1
            style={{
              margin: "2rem 0 0",
              fontSize: "2rem",
              lineHeight: 1.1,
              letterSpacing: "-0.04em",
              fontWeight: 600,
            }}
          >
            Something went wrong.
          </h1>
          <p
            style={{
              margin: "1rem 0 0",
              fontSize: "1rem",
              lineHeight: 1.75,
              color: "var(--ge-muted)",
            }}
          >
            The app hit an unexpected problem and couldn&apos;t load. Try again,
            or reload the home page.
          </p>
          {digest ? (
            <p
              style={{
                margin: "1.25rem 0 0",
                fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                fontSize: "0.75rem",
                color: "var(--ge-subtle)",
              }}
            >
              Reference: {digest}
            </p>
          ) : null}
          <div
            style={{
              marginTop: "2rem",
              display: "flex",
              flexWrap: "wrap",
              gap: "0.75rem",
            }}
          >
            <button
              type="button"
              onClick={() => retry()}
              style={{
                cursor: "pointer",
                border: 0,
                borderRadius: "9999px",
                background: "var(--ge-primary-bg)",
                color: "#fff",
                padding: "0.75rem 1.25rem",
                fontSize: "0.875rem",
                fontWeight: 600,
                fontFamily: "inherit",
              }}
            >
              Try again
            </button>
            {/* A plain anchor forces a full reload, which re-runs the root layout. */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a
              href="/"
              style={{
                borderRadius: "9999px",
                border: "1px solid var(--ge-secondary-border)",
                background: "var(--ge-secondary-bg)",
                color: "var(--ge-secondary-text)",
                padding: "0.75rem 1.25rem",
                fontSize: "0.875rem",
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              Back to home
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
