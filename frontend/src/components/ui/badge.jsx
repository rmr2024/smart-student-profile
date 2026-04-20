import { cn } from '@/lib/utils'

export function Badge({ className, children, ...props }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium bg-gray-100 text-gray-800",
        className
      )}
      {...props}
    >
      {children}
    </span>
  )
}
