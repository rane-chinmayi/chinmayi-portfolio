import Image from "next/image";
import { cn } from "@/lib/cn";

/**
 * Organisation logo on a small white rounded tile (the logo PNGs have white
 * backgrounds, so they are shown as is, `object-contain`). One component for the
 * Career Journey, Education and Work Experience, so they all stay identical.
 *
 * sm = 32px, md = 40px, lg = 40px on phones and 48px from `sm` up.
 */
const sizes = {
  sm: { tile: "size-8 rounded-[8px] p-1", img: "size-6", px: 24 },
  md: { tile: "size-10 rounded-[12px] p-1.5", img: "size-7", px: 28 },
  lg: { tile: "size-10 rounded-[12px] p-1.5 sm:size-12", img: "size-7 sm:size-9", px: 36 },
} as const;

export type LogoTileSize = keyof typeof sizes;

export default function LogoTile({
  src,
  alt,
  size = "md",
  className,
}: {
  src: string;
  /** "<Organisation> logo". */
  alt: string;
  size?: LogoTileSize;
  className?: string;
}) {
  const s = sizes[size];
  return (
    <span className={cn("logo-tile flex shrink-0 items-center justify-center", s.tile, className)}>
      <Image src={src} alt={alt} width={s.px} height={s.px} className={cn("object-contain", s.img)} />
    </span>
  );
}
