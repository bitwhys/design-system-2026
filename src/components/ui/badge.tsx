import React from "react"
import { tv, type VariantProps } from "tailwind-variants"

import { cx } from "@/lib/utils"

const badgeVariants = tv({
  base: cx(
    "inline-flex items-center gap-x-1 whitespace-nowrap rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset",
  ),
  variants: {
    variant: {
      default: ["bg-primary-a3 text-primary-11 ring-primary-8"],
      neutral: ["bg-gray-a3 text-gray-11 ring-gray-8"],
      success: ["bg-(--green-a3) text-(--green-11) ring-(--green-8)"],
      error: ["bg-(--red-a3) text-(--red-11) ring-(--red-8)"],
      warning: ["bg-(--amber-a3) text-(--amber-11) ring-(--amber-8)"],
    },
  },
  defaultVariants: {
    variant: "default",
  },
})

interface BadgeProps
  extends
    React.ComponentPropsWithoutRef<"span">,
    VariantProps<typeof badgeVariants> {}

const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant, ...props }: BadgeProps, forwardedRef) => {
    return (
      <span
        ref={forwardedRef}
        className={cx(badgeVariants({ variant }), className)}
        tremor-id="tremor-raw"
        {...props}
      />
    )
  },
)

Badge.displayName = "Badge"

export { Badge, badgeVariants, type BadgeProps }
