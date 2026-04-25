import * as React from "react"
import { cn } from "@/lib/utils"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "h-9 w-full min-w-0 rounded-lg border border-zinc-200 bg-white px-3 py-1 text-sm transition-all outline-none placeholder:text-zinc-400 focus-visible:border-accent-blue focus-visible:ring-1 focus-visible:ring-accent-blue/20 disabled:pointer-events-none disabled:bg-zinc-50 disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
}

export { Input }
