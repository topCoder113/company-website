import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";

export default function SiteVisual({
  className,
  fallback,
  image,
  style,
}: {
  className: string;
  fallback: ReactNode;
  image?: {
    src: string;
    alt: string;
    sizes: string;
    objectFit?: "cover" | "contain";
    objectPosition?: CSSProperties["objectPosition"];
    fetchPriority?: "high" | "low" | "auto";
    priority?: boolean;
  };
  style?: CSSProperties;
}) {
  return (
    <div className={className} style={style}>
      {image ? (
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={image.sizes}
          fetchPriority={image.fetchPriority}
          priority={image.priority}
          style={{
            objectFit: image.objectFit ?? "cover",
            objectPosition: image.objectPosition,
          }}
        />
      ) : (
        fallback
      )}
    </div>
  );
}
