import type { ComponentProps } from "react"
import { twMerge } from "tailwind-merge"

//
// Advanced props
// ComponentProps<"button"> adds all props from native html button to our
// custom Component. 
//
type ButtonProps = {
  variant?: "primary" | "secondary" | "ghost-destructive"
} & ComponentProps<"button">

export default function Button({ variant = "primary", className, ...props }: ButtonProps) {
  return (
    <button
      {...props}    // disabled={props.disabled} children={props.children} ...
      className={twMerge(          // used to merge tailwind classes and override them
        "transition-colors rounded px-2 py-1 disabled:opacity-30 disabled:cursor-not-allowed",
        getVariantStyles(variant),
        className
      )}
    />
  )
}

type Variant =  "primary" | "secondary" | "ghost-destructive"

function getVariantStyles(variant: Variant) {
  switch (variant) {
    case "primary":
      return "bg-violet-600 hover:bg-violet-500"
    case "secondary":
      return "bg-zinc-700 hover:bg-zinc-600 text-zinc-400"
    case "ghost-destructive":
      return "hover:bg-red-600 text-red-800 hover:text-red-200"
    default:
      throw new Error(`Invalid variant: ${variant}`)
  }
}
