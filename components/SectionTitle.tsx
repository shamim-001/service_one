import type { ReactNode } from "react"

interface SectionTitleProps {
  children: ReactNode
  className?: string
}

export default function SectionTitle({ children, className = "" }: SectionTitleProps) {
  return <h2 className={`text-3xl font-bold text-[#0B1120] md:text-4xl lg:text-5xl ${className}`}>{children}</h2>
}
