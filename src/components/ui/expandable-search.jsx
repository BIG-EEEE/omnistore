import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Command, Search, X } from 'lucide-react'
import { cn } from '../../lib/utils'
import { motionTransitions } from '../../lib/motion'

/* Port of EasyUI "Expandable Search" (easyui.site, MIT): a compact pill that widens on focus, with a clear button and a
   shortcut hint. Light theme, controlled by the parent (value / onChange). The hint is real: Ctrl or Cmd + K focuses it. */
export default function ExpandableSearch({ value, onChange, placeholder = 'Search gadgets', collapsedWidth = 176, expandedWidth = 300, className }) {
  const [focused, setFocused] = useState(false)
  const inputRef = useRef(null)
  const expanded = focused || value !== ''

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        inputRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <motion.div
      role="search"
      animate={{ width: expanded ? expandedWidth : collapsedWidth }}
      transition={motionTransitions.springSnappy}
      onClick={() => inputRef.current?.focus()}
      className={cn('flex h-11 max-w-full cursor-text items-center rounded-full px-4 transition-colors duration-200', expanded ? 'bg-white shadow-float' : 'bg-surface', className)}
    >
      <Search className="mr-2.5 size-4 shrink-0 text-muted" strokeWidth={1.75} aria-hidden="true" />
      <input
        ref={inputRef}
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholder={expanded ? placeholder : 'Search'}
        aria-label="Search gadgets"
        className="min-w-0 flex-1 bg-transparent text-ink outline-none placeholder:text-muted [&::-webkit-search-cancel-button]:hidden"
      />
      <AnimatePresence mode="wait" initial={false}>
        {value ? (
          <motion.button
            key="clear"
            type="button"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => {
              e.stopPropagation()
              onChange('')
              inputRef.current?.focus()
            }}
            aria-label="Clear search"
            className="grid size-6 shrink-0 place-items-center rounded-full text-muted transition-colors hover:bg-tile hover:text-ink"
          >
            <X className="size-3.5" />
          </motion.button>
        ) : (
          <motion.span
            key="hint"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="hidden shrink-0 select-none items-center gap-0.5 rounded-md bg-tile px-1.5 py-0.5 font-mono text-[10px] text-muted sm:flex"
            aria-hidden="true"
          >
            <Command className="size-2.5" />K
          </motion.span>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
