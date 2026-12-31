import { describe, expect, it } from "bun:test";
import { buildScreenshotUrl } from "./urlBuilder";

describe("buildScreenshotUrl", () => {
  it("builds a relative URL when origin is empty and omits default type", () => {
    const result = buildScreenshotUrl(
      {
        url: "https://bootpackdigital.com",
        width: "",
        height: "",
        scale: "",
        quality: "",
        fullPage: false,
        key: "",
        type: "webp",
      },
      ""
    );

    expect(result).toEqual({
      ok: true,
      url: "/api/screenshot?url=https%3A%2F%2Fbootpackdigital.com",
    });
  });

  it("includes non-default parameters and prefixes origin", () => {
    const result = buildScreenshotUrl(
      {
        url: "https://example.com",
        width: 1200,
        height: 800,
        scale: 0.5,
        quality: 80,
        fullPage: true,
        key: "secret",
        type: "png",
      },
      "https://screenshot-maker.bootpack.dev"
    );

    expect(result).toEqual({
      ok: true,
      url: "https://screenshot-maker.bootpack.dev/api/screenshot?url=https%3A%2F%2Fexample.com&width=1200&height=800&scale=0.5&quality=80&fullPage=true&key=secret&type=png",
    });
  });

  it("returns ok: false for invalid input", () => {
    expect(buildScreenshotUrl({ url: "not-a-url" }, "")).toEqual({ ok: false });
    expect(
      buildScreenshotUrl({ url: "https://example.com", width: 0 }, "")
    ).toEqual({ ok: false });
  });
});
