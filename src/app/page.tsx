// Placeholder until F6-06 (Home). Uses only tokens, to check them on the deployed preview.
export default function HomePage() {
  return (
    <main
      id="main"
      className="flex min-h-dvh flex-col justify-between gap-8 bg-paper px-(--grid-margin) py-(--grid-margin) text-ink"
    >
      <h1 className="type-display-xl">OPUS</h1>
      <div className="flex flex-col gap-4">
        <p className="type-display-l">
          Architecture and landscape, designed as one.
        </p>
        <p className="type-body-l text-muted">
          Front-end in progress: design tokens (F6-02).
        </p>
        <a
          href="#main"
          className="inline-flex min-h-(--touch-min) w-fit items-center border-(length:--border-width-default) border-ink bg-accent px-4 type-ui-button text-on-accent"
        >
          Book a consultation →
        </a>
        <p className="type-caption text-muted">
          Unofficial concept redesign. Not affiliated with or endorsed by OPUS.
        </p>
      </div>
    </main>
  );
}
