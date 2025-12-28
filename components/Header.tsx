import Link from "next/link"

export default function Header() {
  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 md:px-6 md:py-6">
        <Link href="/" className="text-2xl font-bold text-[#0B1120] hover:text-[#10B981] transition-colors">
          UrbanNest Realty
        </Link>

        <nav className="flex gap-6 md:gap-8">
          <Link
            href="/"
            className="text-sm font-medium text-[#6B7280] hover:text-[#0B1120] transition-colors md:text-base"
          >
            Home
          </Link>
          <Link
            href="/contact"
            className="text-sm font-medium text-[#6B7280] hover:text-[#0B1120] transition-colors md:text-base"
          >
            Contact
          </Link>
        </nav>
      </div>
    </header>
  )
}
