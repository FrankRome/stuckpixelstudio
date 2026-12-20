import { cn } from "@/lib/utils";

/** Four square "pixels" pinned to the corners of a relatively positioned parent. */
export default function PixelCorners({
  color = "bg-red-500",
  size = "size-2",
}: {
  color?: string;
  size?: string;
}) {
  const base = cn("pointer-events-none absolute", size, color);
  return (
    <>
      <span aria-hidden className={cn(base, "top-0 left-0")} />
      <span aria-hidden className={cn(base, "top-0 right-0")} />
      <span aria-hidden className={cn(base, "bottom-0 left-0")} />
      <span aria-hidden className={cn(base, "right-0 bottom-0")} />
    </>
  );
}
