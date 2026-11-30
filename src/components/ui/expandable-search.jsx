import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Command, Search, X } from 'lucide-react'
import { cn } from '../../lib/utils'

/* Search pill adapted from EasyUI "Expandable Search" (easyui.site, MIT). It no longer changes width on focus, so nothing
   next to it moves: focus shows as a white fill and a ring instead. Controlled by the parent (value / onChange); the
   parent sets the width through className. The shortcut hint is real: Ctrl or Cmd + K focuses the field. */
export default function ExpandableSearch({ value, onChange, placeholder = 'Search gadgets', className }) {
  const [focused, setFocused] = useState(false)
  const inputRef = useRef(null)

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
    <div
      role="search"
      onClick={() => inputRef.current?.focus()}
      className={cn(
        'flex h-11 min-w-0 cursor-text items-center rounded-full px-4 ring-1 transition-[background-color,box-shadow] duration-200',
        focused ? 'bg-white shadow-float ring-ink/15' : 'bg-surface ring-transparent',
        className,
      )}
    >
      <Search className="mr-2.5 size-4 shrink-0 text-muted" strokeWidth={1.75} aria-hidden="true" />
      <input
        ref={inputRef}
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholder={placeholder}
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
    </div>
  )
}
