/** Section heading with optional eyebrow + "view all" link slot. */
export function SectionHeading({
  id,
  title,
  eyebrow,
  action,
  align = "center",
}: {
  id?: string;
  title: string;
  eyebrow?: string;
  action?: React.ReactNode;
  align?: "center" | "left";
}) {
  return (
    <div
      className={
        align === "center"
          ? "mb-8 flex flex-col items-center gap-2 text-center"
          : "mb-8 flex flex-wrap items-end justify-between gap-3"
      }
    >
      <div className={align === "center" ? "" : ""}>
        {eyebrow && (
          <p className="mb-1 text-xs font-semibold uppercase tracking-[0.2em] text-gold-deep">{eyebrow}</p>
        )}
        <h2
          id={id}
          className="font-display text-2xl font-bold text-maroon sm:text-3xl"
        >
          {title}
        </h2>
        <span aria-hidden="true" className="mx-auto mt-2 block h-1 w-16 rounded-full bg-gold-gradient" />
      </div>
      {action}
    </div>
  );
}

export default SectionHeading;
