import { cn } from '@/lib/utils'

export function Label({ className, ...props }) {
  return (
    <label
      className={cn(
        "text-sm font-semibold text-[var(--text-primary)] mb-2 block",
        className
      )}
      {...props}
    />
  )
}
