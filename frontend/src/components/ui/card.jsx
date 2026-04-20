import { cn } from '@/lib/utils'

export function Card({ className, ...props }) {
  return (
    <div
      className={cn(
        "rounded-2xl bg-white shadow-[0_2px_40px_rgba(0,0,0,0.06)] border border-[var(--border)]",
        className
      )}
      {...props}
    />
  )
}

export function CardHeader({ className, ...props }) {
  return <div className={cn("flex flex-col space-y-1.5 p-8", className)} {...props} />
}

export function CardContent({ className, ...props }) {
  return <div className={cn("p-8 pt-0", className)} {...props} />
}
