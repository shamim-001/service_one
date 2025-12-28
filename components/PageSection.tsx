import type { ReactNode } from "react"
import Container from "./Container"

interface PageSectionProps {
  children: ReactNode
  className?: string
}

export default function PageSection({ children, className = "" }: PageSectionProps) {
  return (
    <section className={`py-12 md:py-16 lg:py-20 ${className}`}>
      <Container>{children}</Container>
    </section>
  )
}
