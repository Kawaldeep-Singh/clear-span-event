import Image from "next/image";

type Props = { src: string; alt: string; fit?: "cover" | "contain"; className?: string; sizes?: string; priority?: boolean; quality?: number };
export default function AssetImage({ src, alt, fit = "cover", className = "", sizes = "(max-width: 768px) 90vw, 50vw", priority = false, quality = 90 }: Props) {
  return <Image src={src} alt={alt} fill sizes={sizes} priority={priority} quality={quality} className={`${fit === "contain" ? "object-contain mix-blend-multiply" : "object-cover"} ${className}`} />;
}
