import { cn } from '@/lib/utils'

export function Separator({ className, ...props }) {
  return (
    <div
      className={cn("h-px bg-[var(--border)] my-6", className)}
      {...props}
    />
  )
}
