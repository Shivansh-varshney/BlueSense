import * as React from "react"
import { cn } from "@/lib/utils"

const OceanCard = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & {
    variant?: "default" | "elevated" | "floating"
  }
>(({ className, variant = "default", ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "ocean-card",
      {
        "shadow-wave hover:shadow-depth": variant === "elevated",
        "animate-float shadow-depth": variant === "floating",
      },
      className
    )}
    {...props}
  />
))
OceanCard.displayName = "OceanCard"

const OceanCardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex flex-col space-y-1.5 p-6", className)}
    {...props}
  />
))
OceanCardHeader.displayName = "OceanCardHeader"

const OceanCardTitle = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn(
      "text-2xl font-semibold leading-none tracking-tight",
      className
    )}
    {...props}
  />
))
OceanCardTitle.displayName = "OceanCardTitle"

const OceanCardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn("text-sm text-muted-foreground", className)}
    {...props}
  />
))
OceanCardDescription.displayName = "OceanCardDescription"

const OceanCardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("p-6 pt-0", className)} {...props} />
))
OceanCardContent.displayName = "OceanCardContent"

const OceanCardFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex items-center p-6 pt-0", className)}
    {...props}
  />
))
OceanCardFooter.displayName = "OceanCardFooter"

export { 
  OceanCard, 
  OceanCardHeader, 
  OceanCardFooter, 
  OceanCardTitle, 
  OceanCardDescription, 
  OceanCardContent 
}