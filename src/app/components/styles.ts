export const focusRingClass =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent dark:focus-visible:outline-accent-text";

export const primaryButtonClass = `inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none dark:shadow-none ${focusRingClass}`;

export const secondaryButtonClass = `inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-border-strong bg-surface px-5 py-3 text-sm font-semibold text-foreground transition hover:border-slate-400 motion-reduce:transition-none dark:bg-white/5 dark:hover:border-white/25 dark:hover:bg-white/10 ${focusRingClass}`;
