import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";

export type CardImage = { src: StaticImageData; alt: string };

type FeaturedCardProps = {
  href: string;
  index: string;
  name: string;
  meta: string;
  image: CardImage;
  /** next/image `sizes` for this placement. */
  sizes: string;
  /** Load eagerly (first card in view). */
  priority?: boolean;
  className?: string;
};

/**
 * Project card · Featured (F2-06, F5-02 desktop): 4:5 photo, mono index + heading-2 name,
 * caption meta in caps. The whole card is one link; hover underlines the name.
 */
export function FeaturedCard({
  href,
  index,
  name,
  meta,
  image,
  sizes,
  priority,
  className,
}: FeaturedCardProps) {
  return (
    <Link href={href} className={cn("group flex flex-col gap-3", className)}>
      <div className="relative aspect-4/5 overflow-hidden bg-concrete">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          priority={priority}
          placeholder="blur"
          className="object-cover"
        />
      </div>
      <span className="flex items-baseline gap-3">
        <span className="type-caption text-muted">{index}</span>
        <span className="type-heading-2 text-ink underline-offset-(--space-1) group-hover:underline">
          {name}
        </span>
      </span>
      <span className="type-caption text-muted uppercase">{meta}</span>
    </Link>
  );
}

type ArchiveRowProps = {
  href: string;
  index: string;
  name: string;
  city: string;
};

/**
 * Project card · Archive row (F2-06): ≥ 48 px row on a 1 px rule — index, name, city, arrow.
 * Hover fills the row with ink. Side padding is always there (cancelled by a negative margin, and the rule is drawn
 * inside it), so the hover state never moves the text.
 */
export function ArchiveRow({ href, index, name, city }: ArchiveRowProps) {
  return (
    <Link
      href={href}
      className="group relative -mx-2 grid min-h-13 grid-cols-[auto_1fr_auto_auto] items-center gap-3 px-2 before:absolute before:inset-x-2 before:top-0 before:h-(--border-width-hairline) before:bg-ink hover:bg-ink"
    >
      <span className="type-caption text-muted group-hover:text-concrete">
        {index}
      </span>
      <span className="type-link text-ink group-hover:text-paper">{name}</span>
      <span className="type-small text-muted group-hover:text-concrete">
        {city}
      </span>
      <span
        aria-hidden="true"
        className="type-body text-ink group-hover:text-paper"
      >
        →
      </span>
    </Link>
  );
}
