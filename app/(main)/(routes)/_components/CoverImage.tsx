import { Doc } from "@/convex/_generated/dataModel";
import { cn } from "@/lib/utils";
import Image from "next/image";
import React from "react";

interface CoverImageProps {
  url?: string;
  previre?: boolean;
}
const CoverImage = ({ url, previre }: CoverImageProps) => {
  console.log(url);

  return (
    <div
      className={cn(
        "w-full h-[35vh] relative group",
        !url && "h-[12vh]",
        url && "bg-muted"
      )}
    >
      {!!url && <Image src={url} alt="url" fill className="object-cover" />}
    </div>
  );
};

export default CoverImage;
