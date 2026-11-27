import { createContext, useContext, useEffect, useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, useDragControls } from 'framer-motion'
import { X } from 'lucide-react'
import { cn } from '../../lib/utils'

/* Port of EasyUI "Sheet": slides in from a side, drag or swipe to dismiss, focus trap, Escape to close, scroll lock. */
const spring = { type: 'spring', stiffness: 380, damping: 38, mass: 0.9 }
const SheetContext = createContext(null)
const useSheet = () => useContext(SheetContext)

export function Sheet({ open, onOpenChange, children }) {
  const titleId = useId()
  return <SheetContext.Provider value={{ open, setOpen: onOpenChange, titleId }}>{children}</SheetContext.Provider>
}

export function SheetContent({ className, children }) {
  const { open, setOpen, titleId } = useSheet()
  const panelRef = useRef(null)
  const returnTo = useRef(null)
  const controls = useDragControls()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  useEffect(() => {
    if (!open || !mounted) return
    returnTo.current = document.activeElement
    panelRef.current?.focus({ preventScroll: true })
    const bar = window.innerWidth - document.documentElement.clientWidth
    const { overflow, paddingRight } = document.body.style
    document.body.style.overflow = 'hidden'
    if (bar > 0) document.body.style.paddingRight = `${bar}px`
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = overflow
      document.body.style.paddingRight = paddingRight
      document.removeEventListener('keydown', onKey)
      returnTo.current?.focus?.({ preventScroll: true })
    }
  }, [open, mounted, setOpen])

  const trapTab = (e) => {
    if (e.key !== 'Tab') return
    const nodes = panelRef.current?.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),[tabindex]:not([tabindex="-1"])')
    if (!nodes?.length) return e.preventDefault()
    const first = nodes[0]
    const last = nodes[nodes.length - 1]
    if (e.shiftKey && (document.activeElement === first || document.activeElement === panelRef.current)) {
      e.preventDefault()
      last.focus()
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault()
      first.focus()
    }
  }

  if (!mounted) return null
  return createPortal(
    <AnimatePresence>
      {open && (
        <div key="sheet" className="fixed inset-0 z-50">
          <motion.div
            aria-hidden
            className="absolute inset-0 bg-ink/30"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setOpen(false)}
          />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            tabIndex={-1}
            className={cn('absolute inset-y-0 right-0 flex h-full w-[92vw] max-w-md flex-col overflow-hidden border-l border-line bg-surface text-ink shadow-2xl outline-none', className)}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={spring}
            drag="x"
            dragControls={controls}
            dragListener={false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={{ left: 0, right: 0.6 }}
            dragMomentum={false}
            onDragEnd={(_, info) => (info.offset.x > 96 || info.velocity.x > 500) && setOpen(false)}
            onPointerDown={(e) => e.pointerType !== 'mouse' && controls.start(e)}
            onKeyDown={trapTab}
            style={{ touchAction: 'pan-y' }}
          >
            {children}
            <button
              type="button"
              aria-label="Close cart"
              onClick={() => setOpen(false)}
              className="absolute right-3 top-3 grid size-10 place-items-center rounded-xl text-muted transition hover:bg-tile hover:text-ink active:scale-95"
            >
              <X className="size-4" />
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  )
}

export const SheetHeader = ({ className, ...p }) => <div className={cn('flex flex-col gap-1 px-5 pb-3 pr-14 pt-5', className)} {...p} />

export function SheetTitle({ className, ...p }) {
  const { titleId } = useSheet()
  return <h2 id={titleId} className={cn('text-lg font-medium tracking-tight', className)} {...p} />
}

export const SheetBody = ({ className, ...p }) => <div className={cn('flex-1 overflow-y-auto px-5 py-2', className)} {...p} />
export const SheetFooter = ({ className, ...p }) => <div className={cn('border-t border-line px-5 py-4', className)} {...p} />
