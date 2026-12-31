import { Logo } from "./components/Logo";
import {
  focusRingClass,
  primaryButtonClass,
  secondaryButtonClass,
} from "./components/styles";
import { UrlBuilderForm } from "./components/UrlBuilderForm";

const args = [
  ["url", "string", "—", "The page you want to capture. Required."],
  ["width", "number", "1512", "Viewport width in pixels."],
  ["height", "number", "982", "Viewport height in pixels."],
  ["scale", "number", "0.25", "Output scale, up to 1."],
  ["quality", "number", "50", "Image quality from 1–100."],
  ["fullPage", "boolean", "false", "Capture the complete page."],
  ["type", "png | jpeg | webp | avif", "webp", "The image format to return."],
  ["key", "string", "—", "Your API key, if enabled."],
];

const steps = [
  ["01", "Choose a page", "Pass the address of the site you want to capture."],
  [
    "02",
    "Set the frame",
    "Optionally tune the viewport, full-page capture, format, and quality.",
  ],
  [
    "03",
    "Use the image",
    "Open the generated URL anywhere you need a fresh screenshot.",
  ],
];

const exampleUrl = new URL(
  "https://screenshot-maker.bootpack.dev/api/screenshot"
);
exampleUrl.searchParams.append("url", "https://bootpackdigital.com");

const Arrow = () => (
  <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="size-4">
    <path
      d="M4 10h11m-4-4 4 4-4 4"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default function Home() {
  return (
    <div
      id="top"
      className="min-h-screen overflow-x-clip bg-background text-foreground"
    >
      <a
        href="#main"
        className={`sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white ${focusRingClass}`}
      >
        Skip to content
      </a>

      <div className="relative isolate">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[38rem] bg-[radial-gradient(circle_at_15%_0%,#e0e7ff_0,transparent_32%),radial-gradient(circle_at_80%_8%,#dbeafe_0,transparent_29%)] dark:bg-[radial-gradient(circle_at_15%_0%,rgba(99,102,241,0.16)_0,transparent_32%),radial-gradient(circle_at_80%_8%,rgba(59,130,246,0.12)_0,transparent_29%)]"
        />

        <header className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-5 sm:px-6 sm:py-6 lg:px-8">
          <a
            href="#top"
            className={`inline-flex min-h-11 shrink-0 items-center gap-2.5 rounded-lg py-1 font-semibold tracking-tight text-foreground sm:gap-3 ${focusRingClass}`}
          >
            <Logo
              decorative
              className="size-8 shrink-0 text-accent-text sm:size-9"
            />
            <span className="text-sm sm:text-base">Screenshot Maker</span>
          </a>

          <nav
            aria-label="Primary"
            className="flex items-center gap-3 text-sm font-medium text-muted sm:gap-5"
          >
            <a
              className={`hidden min-h-11 items-center rounded-lg px-2 transition hover:text-foreground motion-reduce:transition-none sm:inline-flex ${focusRingClass}`}
              href="#how-it-works"
            >
              How it works
            </a>
            <a
              className={`inline-flex min-h-11 items-center whitespace-nowrap rounded-full bg-slate-950 px-3.5 text-xs font-semibold text-white transition hover:bg-accent-hover motion-reduce:transition-none sm:px-4 sm:text-sm dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200 ${focusRingClass}`}
              href="#builder"
            >
              <span className="sm:hidden">Create</span>
              <span className="hidden sm:inline">Create a screenshot</span>
            </a>
          </nav>
        </header>

        <main id="main">
          <section className="mx-auto grid max-w-6xl gap-12 px-4 pb-20 pt-10 sm:px-6 sm:pb-24 sm:pt-14 lg:grid-cols-[1.05fr_.95fr] lg:items-center lg:px-8 lg:pb-32 lg:pt-20">
            <div className="max-w-2xl">
              <h1 className="text-balance text-5xl font-semibold leading-[1.04] tracking-[-0.035em] text-foreground sm:text-6xl lg:text-7xl">
                Turn any URL into a polished image.
              </h1>
              <p className="mt-6 max-w-xl text-pretty text-lg leading-8 text-muted">
                Capture web pages at exactly the dimensions, format, and quality
                your workflow needs—using one simple API request.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href="#builder" className={primaryButtonClass}>
                  Build a request <Arrow />
                </a>
                <a href="#how-it-works" className={secondaryButtonClass}>
                  See how it works <Arrow />
                </a>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-950 p-5 text-sm shadow-2xl shadow-indigo-950/15 sm:p-6 dark:border-white/10 dark:shadow-none">
              <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-4 font-mono text-xs text-slate-300">
                <span>GET /api/screenshot</span>
                <span className="text-emerald-300">200 OK</span>
              </div>
              <div className="space-y-2 font-mono text-xs leading-6 sm:text-sm">
                <p>
                  <span className="text-cyan-300">url</span>
                  <span className="text-slate-400">=</span>
                  <span className="text-amber-200">https://your-site.com</span>
                </p>
                <p>
                  <span className="text-cyan-300">width</span>
                  <span className="text-slate-400">=</span>
                  <span className="text-amber-200">1512</span>{" "}
                  <span className="text-slate-400">&amp;</span>{" "}
                  <span className="text-cyan-300">height</span>
                  <span className="text-slate-400">=</span>
                  <span className="text-amber-200">982</span>
                </p>
                <p>
                  <span className="text-cyan-300">type</span>
                  <span className="text-slate-400">=</span>
                  <span className="text-amber-200">webp</span>
                </p>
              </div>
              <div className="mt-7 flex items-center gap-3 rounded-xl bg-emerald-400/10 p-3 text-xs text-emerald-200">
                <span
                  aria-hidden="true"
                  className="size-2 shrink-0 rounded-full bg-emerald-400"
                />
                Returns an image, ready to use.
              </div>
            </div>
          </section>

          <section
            id="how-it-works"
            className="border-y border-border bg-surface-sunken py-20 sm:py-24"
          >
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <div className="max-w-xl">
                <h2 className="text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                  From URL to image in three small steps.
                </h2>
              </div>
              <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-7">
                {steps.map(([number, title, text]) => (
                  <div
                    key={number}
                    className="border-t border-border pt-5 md:pr-7"
                  >
                    <span className="font-mono text-sm tabular-nums text-accent-text">
                      {number}
                    </span>
                    <h3 className="mt-5 text-xl font-semibold tracking-tight text-foreground">
                      {title}
                    </h3>
                    <p className="mt-3 text-pretty leading-7 text-muted">
                      {text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section
            id="builder"
            className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8"
          >
            <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <h2 className="text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                Make your first capture.
              </h2>
              <p className="max-w-sm text-pretty text-sm leading-6 text-muted">
                Your settings become a shareable API URL. Open it to generate
                the image.
              </p>
            </div>
            <UrlBuilderForm />
          </section>

          <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6 lg:px-8">
            <div className="rounded-2xl border border-border bg-surface p-6 sm:p-9">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <h2 className="text-balance text-2xl font-semibold tracking-tight text-foreground">
                  Use a request URL directly.
                </h2>
                <a
                  href={exampleUrl.toString()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex min-h-11 shrink-0 items-center gap-2 rounded-lg py-2 text-sm font-semibold text-accent-text transition hover:text-accent-hover motion-reduce:transition-none dark:hover:text-indigo-300 ${focusRingClass}`}
                >
                  Try the example <Arrow />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>

              <code
                tabIndex={0}
                role="region"
                aria-label="Example screenshot URL"
                className={`mt-6 block overflow-x-auto rounded-xl bg-slate-950 p-4 font-mono text-xs leading-6 text-indigo-100 sm:text-sm dark:inset-ring dark:inset-ring-white/10 ${focusRingClass}`}
              >
                {exampleUrl.toString()}
              </code>

              <details className="group mt-8 border-t border-border pt-3">
                <summary
                  className={`flex min-h-11 cursor-pointer list-none items-center justify-between rounded-lg py-2 text-sm font-semibold text-foreground ${focusRingClass}`}
                >
                  <span>API parameters</span>
                  <span
                    aria-hidden="true"
                    className="text-lg leading-none text-accent-text transition group-open:rotate-45 motion-reduce:transition-none"
                  >
                    +
                  </span>
                </summary>
                <div
                  tabIndex={0}
                  role="region"
                  aria-label="API parameters"
                  className={`mt-4 overflow-x-auto rounded-lg ${focusRingClass}`}
                >
                  <table className="w-full min-w-[640px] text-left text-sm">
                    <thead className="border-b border-border text-xs uppercase tracking-wide text-muted">
                      <tr>
                        <th scope="col" className="pb-3 font-medium">
                          Name
                        </th>
                        <th scope="col" className="pb-3 font-medium">
                          Type
                        </th>
                        <th scope="col" className="pb-3 font-medium">
                          Default
                        </th>
                        <th scope="col" className="pb-3 font-medium">
                          Description
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {args.map(([name, type, defaultValue, description]) => (
                        <tr
                          className="border-b border-border/60 last:border-0"
                          key={name}
                        >
                          <td className="py-3 font-mono text-accent-text">
                            {name}
                          </td>
                          <td className="py-3 font-mono text-xs text-muted">
                            {type}
                          </td>
                          <td className="py-3 font-mono text-xs tabular-nums text-muted">
                            {defaultValue}
                          </td>
                          <td className="py-3 text-muted">{description}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </details>
            </div>
          </section>
        </main>
      </div>

      <footer className="border-t border-border bg-surface-sunken">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-8 lg:px-8">
          <span>©2023–{new Date().getFullYear()} Bootpack Digital</span>
          <a
            className={`inline-flex min-h-11 items-center rounded-lg font-medium text-foreground transition hover:text-accent-text motion-reduce:transition-none ${focusRingClass}`}
            href="https://github.com/bootpackdigital/screenshot-maker"
          >
            View on GitHub
          </a>
        </div>
      </footer>
    </div>
  );
}
