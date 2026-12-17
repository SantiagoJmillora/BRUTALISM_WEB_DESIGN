// Placeholder until F6-06 (Home). The nav is dark on Home, so the first block is ink.
export default function HomePage() {
  return (
    <section
      data-surface="dark"
      className="flex min-h-dvh flex-col justify-end gap-8 bg-ink px-(--grid-margin) pt-(--layout-nav-height) pb-28 text-paper lg:pb-16"
    >
      <p className="type-display-xl" aria-hidden="true">
        OPUS
      </p>
      <h1 className="type-display-l">
        Architecture and landscape, designed as one.
      </h1>
      <p className="type-body-l text-concrete">Front-end in progress (F6).</p>
    </section>
  );
}
