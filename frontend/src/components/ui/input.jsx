import { cn } from '@/lib/utils'

export function Input({ className, ...props }) {
  return (
    <input
      className={cn(
        "flex h-12 w-full rounded-xl border border-[var(--border)] bg-white px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-black focus:border-transparent",
        className
      )}
      {...props}
    />
  )
}
