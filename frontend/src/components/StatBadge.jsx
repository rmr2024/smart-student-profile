import { motion } from 'framer-motion'
import { Badge } from './ui/badge'

export function StatBadge({ label, value }) {
  return (
    <motion.div
      whileHover={{ y: -2 }}
      className="flex flex-col gap-1 bg-gray-50 rounded-xl px-4 py-3 border border-gray-100"
    >
      <span className="text-xs font-medium text-[var(--text-muted)] uppercase tracking-wide">{label}</span>
      <span className="text-sm font-bold text-[var(--text-primary)]">{value}</span>
    </motion.div>
  )
}
