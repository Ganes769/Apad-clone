import * as React from "react";

import { cn } from "@/lib/utils";

function Card({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card"
      className={cn(
        "bg-grey-one text-card-foreground flex flex-col   border w-[306px] min-h-[160px] p-4 mt-8",
        className
      )}
      {...props}
    />
  );
}

export { Card };
