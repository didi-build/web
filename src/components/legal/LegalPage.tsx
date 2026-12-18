import type { LegalDocument } from "@/content/snug-privacy";

type LegalPageProps = {
  document: LegalDocument;
};

/** Plain, readable layout for policy pages. All text comes from the content file. */
export function LegalPage({ document }: LegalPageProps) {
  return (
    <main className="min-h-dvh bg-bg text-ink">
      <article className="mx-auto max-w-2xl px-6 py-16">
        <h1 className="m-0 text-[clamp(1.75rem,1.2rem+2vw,2.5rem)] font-semibold leading-tight text-ink">
          {document.title}
        </h1>
        <p className="mt-2 text-ink-muted">{document.lastUpdated}</p>
        <p className="mt-6">{document.intro}</p>
        {document.sections.map((section) => (
          <section key={section.heading} className="mt-8">
            <h2 className="m-0 text-xl font-semibold">{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-3 break-words">
                {paragraph}
              </p>
            ))}
          </section>
        ))}
      </article>
    </main>
  );
}
