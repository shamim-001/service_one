export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-gray-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-8 md:px-6">
        <p className="text-center text-sm text-[#6B7280]">© {currentYear} UrbanNest Realty. All rights reserved.</p>
      </div>
    </footer>
  )
}
