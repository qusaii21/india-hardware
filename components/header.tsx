"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Types of Paints", href: "#paints" },
    { name: "Brands", href: "#brands" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "Contact", href: "#contact" },
  ]

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-[hsl(var(--border))] shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
{/* Logo */}
<Link href="/" className="flex items-center space-x-3">
  <img
    src="/logo.png"
    alt="Logo"
    width={140}
    height={20}
    className="object-contain"
  />
  
</Link>


          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-[hsl(var(--foreground))] hover:text-[hsl(var(--primary))] font-medium text-sm transition-colors duration-300"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center gap-4">
            <button className="bg-[hsl(var(--accent))] text-white px-6 py-2.5 rounded-lg hover:bg-opacity-90 transition-all duration-300 font-medium text-sm hover:-translate-y-1 hover:shadow-lg">
              Explore Products
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-lg text-[hsl(var(--foreground))] hover:bg-[hsl(var(--muted))]"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden pb-4 space-y-3 border-t border-[hsl(var(--border))] pt-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="block text-[hsl(var(--foreground))] hover:text-[hsl(var(--primary))] font-medium text-sm py-2 transition-colors duration-300"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <button className="w-full bg-[hsl(var(--accent))] text-white px-4 py-2.5 rounded-lg hover:bg-opacity-90 transition-all duration-300 font-medium text-sm">
              Explore Products
            </button>
          </div>
        )}
      </div>
    </header>
  )
}
