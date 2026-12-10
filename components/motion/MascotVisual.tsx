import Image from "next/image";
import { mascotSrc, type MascotPose } from "@/lib/brand";
import { cn } from "@/lib/utils";

/**
 * Hero visual panel with the mascot standing on it (04 §1, 06).
 * All motion is CSS, so no client JS: fade + rise in, one wave (if the
 * wave pose exists), then a gentle float. Reduced motion: still image.
 * With no mascot file yet, a quiet placeholder keeps the layout.
 */
export function MascotVisual({
  pose = "idle",
  wave = false,
  priority = false,
  alt = "",
  className,
}: {
  pose?: MascotPose;
  /** Play the wave pose once before idling (hero only). */
  wave?: boolean;
  /** Hero only: preloads the image for LCP (07). */
  priority?: boolean;
  /** Decorative by default. */
  alt?: string;
  className?: string;
}) {
  const main = mascotSrc(pose);
  const waveSrc = wave ? mascotSrc("wave", { fallback: false }) : null;

  return (
    <div
      className={cn(
        "relative mx-auto aspect-[980/420] w-full max-w-hero overflow-hidden rounded-xl bg-alt",
        "max-sm:aspect-[4/3]",
        className,
      )}
    >
      {/* Soft "ground" the mascot stands on */}
      <div
        aria-hidden
        className="absolute inset-x-[20%] bottom-[8%] h-[6%] rounded-[50%] bg-border/70 blur-md"
      />
      <div className="absolute inset-x-0 top-[8%] bottom-[9%] animate-mascot-in motion-reduce:animate-none">
        <div className="relative h-full animate-float motion-reduce:animate-none">
          {main ? (
            <>
              <Image
                src={main}
                alt={alt}
                fill
                priority={priority}
                sizes="(min-width: 64rem) 40vw, 70vw"
                className={cn(
                  "object-contain object-bottom",
                  waveSrc && "animate-idle-in motion-reduce:animate-none",
                )}
              />
              {waveSrc ? (
                <Image
                  src={waveSrc}
                  alt=""
                  fill
                  priority={priority}
                  sizes="(min-width: 64rem) 40vw, 70vw"
                  className="animate-wave-out object-contain object-bottom motion-reduce:hidden"
                />
              ) : null}
            </>
          ) : (
            // TODO(brand): remove once brand/mascot/mascot-idle.webp is supplied.
            <div
              aria-hidden
              className="mx-auto flex h-full w-[28%] min-w-28 flex-col items-center justify-end"
            >
              <div className="aspect-square w-[62%] rounded-pill border-2 border-dashed border-brand/25" />
              <div className="mt-2 flex w-full flex-1 items-center justify-center rounded-t-[45%] rounded-b-xl border-2 border-dashed border-brand/25">
                <span className="eyebrow text-secondary">Mascot</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
