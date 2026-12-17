import { flagUrl } from "@/lib/flags";
import { cn } from "@/lib/utils";

/** A country flag that fades into the dark header it sits in. Renders nothing for unknown countries. */
export function FlagBackdrop({ name, className }: { name: string; className?: string }) {
  const src = flagUrl(name, 320);
  if (!src) return null;
  const mask = "linear-gradient(to left, black 10%, transparent 95%)";
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img aria-hidden src={src} alt="" style={{ maskImage: mask, WebkitMaskImage: mask }} className={cn("pointer-events-none absolute object-cover opacity-45 saturate-125", className)} />
  );
}
