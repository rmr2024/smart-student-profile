import { cn } from '@/lib/utils'

export function Avatar({ className, children, ...props }) {
  return (
    <div
      className={cn(
        "relative flex h-24 w-24 shrink-0 overflow-hidden rounded-full ring-4 ring-gray-100",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

export function AvatarImage({ src, alt, className }) {
  return src ? (
    <img src={src} alt={alt} className={cn("aspect-square h-full w-full object-cover", className)} />
  ) : null
}

export function AvatarFallback({ children, className }) {
  return (
    <div className={cn("flex h-full w-full items-center justify-center bg-gradient-to-br from-gray-200 to-gray-300 text-2xl font-bold text-gray-700", className)}>
      {children}
    </div>
  )
}
