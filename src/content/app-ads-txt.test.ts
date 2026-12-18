import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

// Seam: the static file AdMob crawls at https://didi.build/app-ads.txt.
describe("app-ads.txt", () => {
  it("authorizes Didi Build's AdMob publisher account", () => {
    const file = readFileSync(join(process.cwd(), "public", "app-ads.txt"), "utf8");
    expect(file.trim()).toBe("google.com, pub-2948450795393634, DIRECT, f08c47fec0942fa0");
  });
});
