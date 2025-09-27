import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const oceanButtonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-lg text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        ocean: "btn-ocean",
        wave: "bg-gradient-wave text-foreground hover:shadow-wave",
        surface: "bg-gradient-surface text-foreground border border-border hover:shadow-float",
        danger: "bg-destructive text-destructive-foreground hover:bg-destructive/90 shadow-float",
        success: "bg-success text-success-foreground hover:bg-success/90 shadow-float",
        warning: "bg-warning text-warning-foreground hover:bg-warning/90 shadow-float",
        info: "bg-info text-info-foreground hover:bg-info/90 shadow-float",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-lg px-3",
        lg: "h-11 rounded-lg px-8",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "ocean",
      size: "default",
    },
  }
)

export interface OceanButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof oceanButtonVariants> {
  asChild?: boolean
}

const OceanButton = React.forwardRef<HTMLButtonElement, OceanButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(oceanButtonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
OceanButton.displayName = "OceanButton"

export { OceanButton, oceanButtonVariants }