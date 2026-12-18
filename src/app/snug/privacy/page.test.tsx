import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import SnugPrivacyPage from "@/app/snug/privacy/page";
import { snugPrivacyContent } from "@/content/snug-privacy";

// Seam: the route renders the policy from the content file, so Google Play reviewers see every section.
describe("Snug privacy policy page", () => {
  it("renders the title, date and every section heading", () => {
    const html = renderToStaticMarkup(<SnugPrivacyPage />);
    expect(html).toContain(snugPrivacyContent.title);
    expect(html).toContain(snugPrivacyContent.lastUpdated);
    for (const section of snugPrivacyContent.sections) {
      expect(html).toContain(section.heading);
    }
  });

  it("has no em dashes in user-facing copy", () => {
    expect(JSON.stringify(snugPrivacyContent)).not.toContain("\u2014");
  });
});
