import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import * as React from 'react'

import { cn } from '@/lib/utils'

/**
 * Button primitives mapped to the Vercel design system (design.md):
 * - solid / soft: #171717 fill, #FFFFFF text, 14px/500, 6px radius, hover #383838
 * - outline: #FFFFFF fill, #171717 text, 14px/500, 6px radius, --shadow-outline, hover #F2F2F2
 * - ghost: transparent fill, #4D4D4D text, 14px/400, 0px radius, 0px padding, hover #171717
 */
const buttonVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 text-[14px] leading-[1.43] font-medium whitespace-nowrap transition-[color,background-color,box-shadow,transform] duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        soft: 'rounded-[6px] bg-[var(--primary)] text-[var(--on-primary)] hover:bg-[var(--primary-hover)] active:scale-[0.98]',
        solid: 'rounded-[6px] bg-[var(--primary)] text-[var(--on-primary)] hover:bg-[var(--primary-hover)] active:scale-[0.98]',
        outline:
          'rounded-[6px] bg-[var(--surface-container-low)] text-[var(--on-surface)] shadow-[var(--shadow-outline)] hover:bg-[var(--outline-hover)] active:scale-[0.98]',
        muted:
          'rounded-[6px] bg-[var(--surface-container)] text-[var(--on-surface)] hover:bg-[var(--outline-hover)] active:scale-[0.98]',
        ghost:
          'h-auto rounded-none bg-transparent p-0 font-normal text-[var(--on-surface-variant)] hover:text-[var(--on-surface)]',
        danger: 'rounded-[6px] bg-[var(--destructive)] text-[var(--on-primary)] hover:opacity-90 active:scale-[0.98]',
      },
      size: {
        sm: 'h-8 px-[12px]',
        md: 'h-10 px-[16px]',
        lg: 'h-11 px-[20px]',
        icon: 'size-9',
      },
    },
    compoundVariants: [
      { variant: 'ghost', size: 'sm', className: 'h-auto px-0' },
      { variant: 'ghost', size: 'md', className: 'h-auto px-0' },
      { variant: 'ghost', size: 'lg', className: 'h-auto px-0' },
    ],
    defaultVariants: {
      variant: 'solid',
      size: 'md',
    },
  },
)

type ButtonProps = React.ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
    iconRight?: React.ReactNode
  }

function Button({ className, variant, size, asChild = false, iconRight, children, ...props }: ButtonProps) {
  const Comp = asChild ? Slot : 'button'
  const iconElement = !asChild && iconRight ? (
    <span aria-hidden="true" className="inline-flex">{iconRight}</span>
  ) : null
  return (
    <Comp data-slot="button" className={cn(buttonVariants({ variant, size }), className)} {...props}>
      {children}
      {iconElement}
    </Comp>
  )
}

export { Button, buttonVariants }
