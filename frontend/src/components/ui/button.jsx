import { cn } from '@/lib/utils'

export function Button({ className, children, variant = 'default', ...props }) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center rounded-full px-8 py-3 text-sm font-semibold transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed",
        variant === 'default' && "bg-black text-white hover:scale-105 active:scale-95",
        variant === 'outline' && "border-2 border-black text-black hover:bg-black hover:text-white",
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
}
