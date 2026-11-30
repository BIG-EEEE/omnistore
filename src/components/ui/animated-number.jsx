import { useEffect } from 'react'
import { motion, useSpring, useTransform } from 'framer-motion'
import { cn } from '../../lib/utils'

/* Port of EasyUI "Animated Number Morph" (easyui.site, MIT): each digit is a rolling column driven by a spring. */
function DigitColumn({ digit, stiffness = 160, damping = 18, mass = 0.8 }) {
  const isNumber = !Number.isNaN(parseInt(digit, 10))
  const numValue = isNumber ? parseInt(digit, 10) : 0
  const spring = useSpring(numValue, { stiffness, damping, mass })
  const y = useTransform(spring, (current) => `-${current * 10}%`)

  useEffect(() => {
    spring.set(numValue)
  }, [spring, numValue])

  if (!isNumber) return <span className="inline-block">{digit}</span>

  return (
    <div className="relative inline-block h-[1.15em] w-[0.6em] overflow-hidden text-center leading-[1.15em]">
      <motion.div style={{ y }} className="flex select-none flex-col">
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
          <div key={n} className="flex h-[1.15em] items-center justify-center">{n}</div>
        ))}
      </motion.div>
    </div>
  )
}

export default function AnimatedNumber({ value, decimals = 0, prefix = '', suffix = '', useGrouping = true, className }) {
  const fixed = Math.abs(value).toFixed(decimals)
  const [intPart, decPart] = fixed.split('.')
  const grouped = useGrouping ? intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',') : intPart
  const text = `${value < 0 ? '-' : ''}${grouped}${decPart !== undefined ? '.' + decPart : ''}`

  return (
    <span className={cn('inline-flex items-baseline tracking-tight tabular-nums', className)}>
      {/* The rolling digits are decoration; screen readers get the plain value. */}
      <span className="sr-only">{`${prefix}${text}${suffix}`}</span>
      {prefix && <span className="mr-0.5" aria-hidden="true">{prefix}</span>}
      <span className="inline-flex items-baseline overflow-hidden" aria-hidden="true">
        {text.split('').map((char, i) => (
          <DigitColumn key={`${i}-${/[,.-]/.test(char) ? char : 'n'}`} digit={char} />
        ))}
      </span>
      {suffix && <span className="ml-0.5" aria-hidden="true">{suffix}</span>}
    </span>
  )
}
