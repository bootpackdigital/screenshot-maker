import Link from "next/link";
import type { ReactNode } from "react";
import { CurrentPath } from "./CurrentPath";
import { Logo } from "./Logo";
import {
  focusRingClass,
  primaryButtonClass,
  secondaryButtonClass,
} from "./styles";

// Shared frame for not-found.tsx and error.tsx so both keep the landing page's
// header, background wash, and "request card" look.
export const ErrorShell = ({
  eyebrow,
  title,
  description,
  status,
  statusTone,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  status: string;
  statusTone: "amber" | "rose";
  children: ReactNode;
}) => (
  <div className="flex min-h-screen flex-col overflow-x-clip bg-background text-foreground">
    <div className="relative isolate flex flex-1 flex-col">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[38rem] bg-[radial-gradient(circle_at_15%_0%,#e0e7ff_0,transparent_32%),radial-gradient(circle_at_80%_8%,#dbeafe_0,transparent_29%)] dark:bg-[radial-gradient(circle_at_15%_0%,rgba(99,102,241,0.16)_0,transparent_32%),radial-gradient(circle_at_80%_8%,rgba(59,130,246,0.12)_0,transparent_29%)]"
      />
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 py-5 sm:px-6 sm:py-6 lg:px-8">
        <Link
          href="/"
          className={`inline-flex min-h-11 items-center gap-3 rounded-lg py-1 font-semibold tracking-tight text-foreground ${focusRingClass}`}
        >
          <Logo decorative className="size-9 text-accent-text" />
          <span>Screenshot Maker</span>
        </Link>
      </header>
      <main className="mx-auto grid w-full max-w-6xl flex-1 gap-12 px-4 pb-24 pt-10 sm:px-6 lg:grid-cols-[1.05fr_.95fr] lg:items-center lg:px-8">
        <div className="max-w-2xl">
          <p className="mb-4 font-mono text-xs font-medium text-accent-text">
            {eyebrow}
          </p>
          <h1 className="text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.035em] text-foreground sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-6 max-w-xl text-pretty text-lg leading-8 text-muted">
            {description}
          </p>
          <div className="mt-9 flex flex-wrap gap-3">{children}</div>
        </div>
        <div className="overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-950 p-5 text-sm shadow-2xl shadow-indigo-950/15 sm:p-6 dark:border-white/10 dark:shadow-none">
          <p className="break-all font-mono text-slate-300">
            GET{" "}
            <span className="text-indigo-300">
              <CurrentPath />
            </span>
          </p>
          <div
            className={`mt-7 flex items-center gap-3 rounded-xl p-3 text-xs ${
              statusTone === "amber"
                ? "bg-amber-400/10 text-amber-200"
                : "bg-rose-400/10 text-rose-200"
            }`}
          >
            <span
              aria-hidden="true"
              className={`size-2 shrink-0 rounded-full ${
                statusTone === "amber" ? "bg-amber-400" : "bg-rose-400"
              }`}
            />
            {status}
          </div>
        </div>
      </main>
    </div>
    <footer className="border-t border-border bg-surface-sunken">
      <div className="mx-auto max-w-6xl px-4 py-8 text-sm text-muted sm:px-6 lg:px-8">
        ©2023–{new Date().getFullYear()} Bootpack Digital
      </div>
    </footer>
  </div>
);

export { primaryButtonClass, secondaryButtonClass };
