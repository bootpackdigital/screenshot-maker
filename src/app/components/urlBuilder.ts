import { z } from "zod";
import { DEFAULT_TYPE, inputSchema } from "../api/screenshot/validation";

export type UrlBuilderInputs = z.infer<typeof inputSchema>;

export function buildScreenshotUrl(
  data: Partial<UrlBuilderInputs>,
  origin: string
): { ok: true; url: string } | { ok: false } {
  const parsedData = inputSchema.safeParse(data);
  if (!parsedData.success) {
    return { ok: false };
  }

  const params = new URLSearchParams();
  const keys = Object.keys(parsedData.data) as (keyof UrlBuilderInputs)[];

  for (const key of keys) {
    const value = parsedData.data[key];
    if (value) {
      params.set(key, value.toString());
    }
  }

  if (parsedData.data.type === DEFAULT_TYPE) {
    params.delete("type");
  }

  const query = params.toString();
  const path = query ? `/api/screenshot?${query}` : "/api/screenshot";
  return { ok: true, url: origin ? `${origin}${path}` : path };
}
