import * as React from 'react'

import { cn } from '@/lib/utils'

function Card({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="card"
      className={cn(
        'card-chai group relative flex flex-col overflow-hidden text-[var(--on-surface)]',
        className,
      )}
      {...props}
    />
  )
}

function CardMedia({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-media"
      className={cn(
        'relative aspect-video w-full shrink-0 overflow-hidden [&>img]:size-full [&>img]:object-cover [&>img]:transition-transform [&>img]:duration-200 motion-safe:group-hover:[&>img]:scale-[1.02]',
        className,
      )}
      {...props}
    />
  )
}

function CardBody({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="card-body" className={cn('flex min-w-0 flex-1 flex-col gap-[6px] p-[20px]', className)} {...props} />
}

function CardTitle({ className, ...props }: React.ComponentProps<'h3'>) {
  return (
    <h3
      data-slot="card-title"
      className={cn('font-display text-[20px] leading-[1.3] font-[450] tracking-[-0.03em] text-[var(--on-surface)]', className)}
      {...props}
    />
  )
}

function CardText({ className, ...props }: React.ComponentProps<'p'>) {
  return (
    <p
      data-slot="card-text"
      className={cn('line-clamp-2 text-[14px] leading-[1.43] text-[var(--on-surface-variant)]', className)}
      {...props}
    />
  )
}

function CardFooter({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="card-footer" className={cn('mt-auto flex items-end justify-between gap-[12px] pt-[12px]', className)} {...props} />
}

export { Card, CardBody, CardFooter, CardMedia, CardText, CardTitle }
