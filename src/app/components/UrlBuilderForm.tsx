"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useSyncExternalStore } from "react";
import {
  FormProvider,
  Resolver,
  SubmitHandler,
  useForm,
  useFormContext,
  useWatch,
} from "react-hook-form";
import {
  DEFAULT_HEIGHT,
  DEFAULT_QUALITY,
  DEFAULT_SCALE,
  DEFAULT_TYPE,
  DEFAULT_WIDTH,
  inputSchema,
} from "../api/screenshot/validation";
import { primaryButtonClass } from "./styles";
import { buildScreenshotUrl, type UrlBuilderInputs } from "./urlBuilder";

const defaultUrl = "https://bootpackdigital.com";

const subscribe = () => () => {};

function useOrigin() {
  return useSyncExternalStore(
    subscribe,
    () => window.location.origin,
    () => ""
  );
}

export const UrlBuilderForm = () => {
  const origin = useOrigin();

  const methods = useForm<UrlBuilderInputs>({
    defaultValues: {
      url: defaultUrl,
      width: "",
      height: "",
      scale: "",
      quality: "",
      fullPage: false,
      key: "",
      type: DEFAULT_TYPE,
    },
    mode: "onChange",
    resolver: zodResolver(inputSchema) as Resolver<UrlBuilderInputs>,
  });

  const watchedValues = useWatch({ control: methods.control });
  const generated = buildScreenshotUrl(watchedValues, origin);

  const onSubmit: SubmitHandler<UrlBuilderInputs> = (data) => {
    const result = buildScreenshotUrl(data, origin);
    if (result.ok) {
      window.open(result.url, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <div className="grid gap-8 rounded-2xl border border-border bg-surface p-5 sm:p-8">
      <FormProvider {...methods}>
        <form
          className="grid gap-x-4 gap-y-6"
          onSubmit={methods.handleSubmit(onSubmit)}
          noValidate
        >
          <InputField
            id="url"
            label="URL"
            placeholder="https://..."
            type="url"
            required
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            <InputField
              id="width"
              label="Width"
              min={1}
              placeholder={DEFAULT_WIDTH.toString()}
              type="number"
            />
            <InputField
              id="height"
              label="Height"
              min={1}
              placeholder={DEFAULT_HEIGHT.toString()}
              type="number"
            />
            <InputField
              id="scale"
              label="Scale"
              max={1}
              min={0.1}
              placeholder={DEFAULT_SCALE.toString()}
              step={0.1}
              type="number"
            />
            <SelectField
              id="type"
              label="Type"
              options={[
                { label: "PNG", value: "png" },
                { label: "JPEG", value: "jpeg" },
                { label: "WebP", value: "webp" },
                { label: "AVIF", value: "avif" },
              ]}
            />
            <InputField
              id="quality"
              label="Quality"
              max={100}
              min={1}
              placeholder={DEFAULT_QUALITY.toString()}
              type="number"
            />
            <CheckboxField label="Full Page" id="fullPage" />
            <InputField
              className="sm:col-span-2"
              label="API Key"
              id="key"
              type="text"
              placeholder="your-api-key"
            />
          </div>
          <div className="flex justify-start">
            <button
              type="submit"
              disabled={!generated.ok}
              className={primaryButtonClass}
            >
              Open screenshot
              <span className="sr-only"> (opens in a new tab)</span>
            </button>
          </div>
        </form>
      </FormProvider>

      <div className="rounded-xl bg-slate-950 p-5 text-slate-100 dark:inset-ring dark:inset-ring-white/10">
        <h3 className="text-sm font-semibold text-white">Generated URL</h3>
        <div className="mt-2" aria-live="polite" aria-atomic="true">
          {generated.ok ? (
            <code className="block font-mono text-xs leading-6 sm:text-sm">
              <a
                className="inline-flex min-h-11 items-center py-2 break-all text-indigo-200 underline decoration-indigo-400/60 underline-offset-4 transition hover:text-white focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-300 motion-reduce:transition-none"
                href={generated.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {generated.url}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </code>
          ) : (
            <p className="py-2 text-xs text-rose-300 sm:text-sm">
              Fix the highlighted fields above to generate a valid request URL.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

const InputField = ({
  label,
  id,
  className,
  required,
  ...props
}: {
  label: string;
  id: keyof UrlBuilderInputs;
} & React.InputHTMLAttributes<HTMLInputElement>) => {
  const {
    register,
    formState: { errors },
  } = useFormContext<UrlBuilderInputs>();

  const error = errors[id];
  const errorId = `${id}-error`;

  return (
    <div className={className}>
      <label className={styles.label} htmlFor={id}>
        {label}
        {required ? (
          <span
            aria-hidden="true"
            className="ml-1 text-red-600 dark:text-rose-400"
          >
            *
          </span>
        ) : null}
      </label>
      <input
        id={id}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        {...props}
        className={styles.inputText}
        {...register(id)}
      />
      {error && (
        <span id={errorId} className={styles.error}>
          {error.message}
        </span>
      )}
    </div>
  );
};

const CheckboxField = ({
  label,
  id,
}: {
  label: string;
  id: keyof UrlBuilderInputs;
}) => {
  const { register } = useFormContext<UrlBuilderInputs>();

  return (
    <div className="flex flex-col justify-end">
      <label
        htmlFor={id}
        className="inline-flex min-h-11 cursor-pointer items-center gap-3 self-start text-sm font-medium text-foreground select-none"
      >
        <span className="relative inline-flex size-6 shrink-0 items-center justify-center">
          <input
            id={id}
            type="checkbox"
            className="peer size-6 cursor-pointer appearance-none rounded-md border border-border-strong bg-surface-sunken transition checked:border-accent checked:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none dark:focus-visible:outline-accent-text"
            {...register(id)}
          />
          <svg
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute size-3.5 text-white opacity-0 transition-opacity peer-checked:opacity-100 motion-reduce:transition-none"
          >
            <path
              d="M3.5 8.5 6.5 11.5 12.5 4.5"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <span>{label}</span>
      </label>
    </div>
  );
};

const SelectField = ({
  id,
  label,
  options,
  className,
}: {
  id: keyof UrlBuilderInputs;
  label: string;
  options: { label: string; value: string }[];
  className?: string;
}) => {
  const { register } = useFormContext<UrlBuilderInputs>();

  return (
    <div className={className}>
      <label className={styles.label} htmlFor={id}>
        {label}
      </label>
      <div className="relative">
        <select
          className={`${styles.inputText} pr-10`}
          id={id}
          {...register(id)}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <svg
          viewBox="0 0 20 20"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted"
        >
          <path
            d="m6 8 4 4 4-4"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
};

const styles = {
  label: "mb-2 block text-sm font-medium text-foreground",
  inputText:
    "block min-h-11 w-full appearance-none rounded-xl border border-border-strong bg-surface-sunken px-3 py-2.5 text-foreground transition placeholder:text-slate-500 focus:border-accent focus:outline-transparent focus:ring-4 focus:ring-accent-ring aria-invalid:border-red-600 aria-invalid:focus:border-red-600 aria-invalid:focus:ring-red-600/15 motion-reduce:transition-none dark:placeholder:text-slate-400 dark:focus:border-accent-text dark:aria-invalid:border-rose-400 dark:aria-invalid:focus:border-rose-400 dark:aria-invalid:focus:ring-rose-400/20",
  error: "mt-1.5 block text-sm text-red-600 dark:text-rose-400",
};
