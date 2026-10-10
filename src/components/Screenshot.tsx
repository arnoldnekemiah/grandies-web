import Image, { type StaticImageData } from "next/image";

/** An app window screenshot. The images already have the window's rounded
 *  corners as transparency, so the shadow follows the window's shape. */
export function Screenshot({
  src,
  alt,
  sizes,
  preload = false,
  glow = false,
}: {
  src: StaticImageData;
  alt: string;
  sizes: string;
  preload?: boolean;
  glow?: boolean;
}) {
  return (
    <div className="relative">
      {glow && (
        <div
          aria-hidden="true"
          className="absolute inset-x-[10%] top-[12%] bottom-0 -z-10 rounded-full bg-grandie/25 blur-[90px]"
        />
      )}
      <Image
        src={src}
        alt={alt}
        sizes={sizes}
        preload={preload}
        quality={85}
        placeholder="blur"
        className="h-auto w-full drop-shadow-[0_24px_48px_rgb(0_0_0/0.55)]"
      />
    </div>
  );
}
