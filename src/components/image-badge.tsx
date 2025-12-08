import Image from "next/image";

import { Badge } from "./ui/badge";

export function ImageBadge({
  src,
  alt,
  text,
  ...props
}: {
  src: string;
  alt: string;
  text: string;
}) {
  return (
    <Badge className="flex items-center gap-1" {...props}>
      <Image
        src={src}
        width={32}
        height={32}
        alt={alt}
        className="h-[1em] w-[1em] object-contain drop-shadow-sm drop-shadow-white/25"
      />
      <span>{text}</span>
    </Badge>
  );
}
