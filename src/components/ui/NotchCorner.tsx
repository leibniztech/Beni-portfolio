import { isPlaceholder } from "@/lib/content";

/*
 * Adapted from "Notched Project Card" by maudbenaddi
 * (https://21st.dev/@maudbenaddi/components/notched-project-card).
 *
 * Sits in the top-right corner of a relative, notched Card. The notch is three
 * layers painted in the page colour: a block with a concave corner that is
 * concentric with the arrow disc, and a small fillet at each end so the card's
 * edge curves into the cut instead of meeting it on a point.
 */
const DISC = 48; // the arrow disc, px; 48 keeps the touch target above 44
const GAP = 8; // paper visible between the disc and the cut, px
const BLOCK = DISC + GAP + GAP / 2; // the notch block, px
const RADIUS = BLOCK - DISC / 2; // centred on the disc, so the cut is concentric
const FILLET = 18;

const surface = "var(--color-background)";

type Props = {
  href?: string;
  /** Accessible name, e.g. "Live demo: Portfolio site". */
  label: string;
};

export function NotchCorner({ href, label }: Props) {
  const live = href && !isPlaceholder(href);
  const external = live && /^https?:\/\//.test(href);

  const arrow = (
    <svg
      aria-hidden="true"
      viewBox="0 0 12 12"
      className="size-4 transition-transform duration-300 ease-out-soft group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 2h6v6M10 2 2 10" />
    </svg>
  );

  const disc =
    "absolute top-0 right-0 flex items-center justify-center rounded-full bg-foreground text-background";

  return (
    <>
      <div
        aria-hidden="true"
        className="absolute top-0 right-0"
        style={{
          width: BLOCK,
          height: BLOCK,
          borderBottomLeftRadius: RADIUS,
          background: surface,
        }}
      />
      {[
        { top: 0, right: BLOCK },
        { top: BLOCK, right: 0 },
      ].map((pos) => (
        <div
          key={`${pos.top}-${pos.right}`}
          aria-hidden="true"
          className="absolute"
          style={{
            ...pos,
            width: FILLET,
            height: FILLET,
            background: `radial-gradient(circle at bottom left, transparent ${FILLET - 0.5}px, ${surface} ${FILLET}px)`,
          }}
        />
      ))}

      {live ? (
        <a
          href={href}
          aria-label={label}
          className={`group ${disc} transition-[background-color,scale] duration-300 ease-out-soft hover:bg-accent active:scale-95 motion-reduce:transition-none`}
          style={{ width: DISC, height: DISC }}
          {...(external
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {})}
        >
          {arrow}
        </a>
      ) : (
        <span
          aria-hidden="true"
          className={`${disc} opacity-30`}
          style={{ width: DISC, height: DISC }}
        >
          {arrow}
        </span>
      )}
    </>
  );
}
