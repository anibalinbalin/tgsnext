import { heroSections, programs, textSections, mainNavigation } from '@/data';

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <main className="mx-auto max-w-[var(--max-width-container)] px-[var(--spacing-gutter)] py-16">
        <h1 className="text-primary">The Garzón School - Data Test</h1>

        {/* Hero Sections Test */}
        <section className="mt-12">
          <h2>Hero Sections ({heroSections.length})</h2>
          <ul className="mt-4 space-y-2">
            {heroSections.map((hero) => (
              <li key={hero.id} className="border-l-4 border-primary pl-4">
                <strong>{hero.content.heading.text}</strong>
                <span className="ml-2 text-sm text-muted-foreground">
                  [{hero.theme}]
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* Programs Test */}
        <section className="mt-12">
          <h2>Programs ({programs.length})</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {programs.map((program) => (
              <div key={program.id} className="border border-border p-4">
                <h3 className="text-lg">{program.title}</h3>
                <p className="mt-2 text-sm">{program.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Text Sections Test */}
        <section className="mt-12">
          <h2>Text Sections ({textSections.length})</h2>
          <ul className="mt-4 space-y-2">
            {textSections.map((section) => (
              <li key={section.id}>
                <strong>{section.heading}</strong>
                {section.hasUnderline && (
                  <span className="ml-2 text-xs text-primary">[underline]</span>
                )}
              </li>
            ))}
          </ul>
        </section>

        {/* Navigation Test */}
        <section className="mt-12">
          <h2>Navigation ({mainNavigation.length} items)</h2>
          <ul className="mt-4 space-y-1">
            {mainNavigation.map((item) => (
              <li key={item.href}>
                <strong>{item.label}</strong>
                {item.items && (
                  <span className="ml-2 text-sm text-muted-foreground">
                    ({item.items.length} sub-items)
                  </span>
                )}
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
