import Image from "next/image";

import { Badge } from "./badge";

export function ImageBadge({
  src,
  alt,
  text,
  tooltip,
}: {
  src: string;
  alt: string;
  text: string;
  tooltip?: string;
}) {
  return (
    <Badge className="flex items-center gap-1" tooltip={tooltip}>
      <Image
        src={src}
        width={32}
        height={32}
        alt={alt}
        className="h-[1.2em] w-[1.2em] object-contain"
      />
      <span>{text}</span>
    </Badge>
  );
}
