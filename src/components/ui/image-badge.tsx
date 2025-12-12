import Image from "next/image";

import { Badge } from "./badge";
import { Tooltip, TooltipContent, TooltipTrigger } from "./tooltip";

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
  const content = (
    <Badge className="flex items-center gap-1">
      <Image
        src={src}
        width={32}
        height={32}
        alt={alt}
        className="h-[1em] w-[1em] object-contain"
      />
      <span>{text}</span>
    </Badge>
  );

  if (tooltip) {
    return (
      <Tooltip>
        <TooltipTrigger asChild>{content}</TooltipTrigger>
        <TooltipContent>
          <p className="font-semibold">{tooltip}</p>
        </TooltipContent>
      </Tooltip>
    );
  }

  return content;
}
