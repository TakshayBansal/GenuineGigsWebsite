import Image from "next/image";
import { shots, type ShotKey } from "@/lib/site";

/** A product screenshot in a quiet browser frame. All screens are captured at 1920 × 1000 from the synthetic test workspace. */
export function ProductFrame({ shot, label, priority = false }: { shot: ShotKey; label: string; priority?: boolean }) {
  const { src, alt } = shots[shot];
  return (
    <figure className="product-frame">
      <div className="frame-bar" aria-hidden="true"><span className="frame-dots"><i /><i /><i /></span><span className="frame-label">{label}</span></div>
      <Image src={src} alt={alt} width={1920} height={1000} priority={priority} quality={88} sizes="(max-width: 900px) 96vw, 1200px" />
    </figure>
  );
}
