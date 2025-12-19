import { Facebook, Instagram, Linkedin, Phone, Mail, MapPin } from "lucide-react"
import Link from "next/link"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-[hsl(var(--foreground))] text-white pt-16 md:pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Company */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-[hsl(var(--accent))] rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">IH</span>
              </div>
              <span className="text-lg font-bold">India Hardware</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Premium paints and coatings for homes, businesses, and industrial applications across India.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-white mb-4 text-lg">Quick Links</h3>
            <ul className="space-y-3">
              {["Home", "Products", "Brands", "About", "Contact"].map((link) => (
                <li key={link}>
                  <Link
                    href={`#${link.toLowerCase()}`}
                    className="text-gray-400 hover:text-[hsl(var(--accent))] transition-colors duration-300 text-sm"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-white mb-4 text-lg">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-gray-400 text-sm hover:text-[hsl(var(--accent))] transition-colors duration-300 cursor-pointer">
                <Phone size={18} />
                <span>+91 9876543210</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400 text-sm hover:text-[hsl(var(--accent))] transition-colors duration-300 cursor-pointer">
                <Mail size={18} />
                <span>info@indiahardware.com</span>
              </li>
              <li className="flex items-start gap-3 text-gray-400 text-sm">
                <MapPin size={18} className="mt-1 flex-shrink-0" />
                <span>123 Paint Street, Mumbai, India</span>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="font-semibold text-white mb-4 text-lg">Follow Us</h3>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 bg-gray-700 hover:bg-[hsl(var(--accent))] rounded-lg flex items-center justify-center transition-colors duration-300"
              >
                <Facebook size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-700 hover:bg-[hsl(var(--accent))] rounded-lg flex items-center justify-center transition-colors duration-300"
              >
                <Instagram size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-700 hover:bg-[hsl(var(--accent))] rounded-lg flex items-center justify-center transition-colors duration-300"
              >
                <Linkedin size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 mb-8" />

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-gray-400 text-sm">
          <p>&copy; {currentYear} India Hardware. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-[hsl(var(--accent))] transition-colors duration-300">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-[hsl(var(--accent))] transition-colors duration-300">
              Terms of Service
            </Link>
            <Link href="#" className="hover:text-[hsl(var(--accent))] transition-colors duration-300">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
