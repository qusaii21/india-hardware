"use client"
import { motion } from "framer-motion"
import Image from "next/image"

// Paint brand logos - place in public/brands folder
const brands = [
  { name: "Asian Paints", src: "/asian-paints-logo.jpg" },
  { name: "Berger", src: "/berger-paints-logo.jpg" },
  { name: "Nippon", src: "/nippon-paint-logo.jpg" },
  { name: "Dulux", src: "/dulux-paint-logo.jpg" },
  { name: "Kansai", src: "/kansai-paint-logo.jpg" },
  { name: "Nerolac", src: "/nerolac-paint-logo.jpg" },
  { name: "Jotun", src: "/jotun-paint-logo.jpg" },
  { name: "Shalimar", src: "/shalimar-paints-logo.jpg" },
]

export default function BrandsCarousel() {
  return (
    <section className="py-16 bg-gradient-to-r from-[hsl(var(--primary))] to-[hsl(var(--deep-blue))] border-y border-[hsl(var(--primary))]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h3 className="font-semibold text-2xl md:text-3xl text-white mb-2">Trusted Brands We Work With</h3>
          <p className="text-white/90 text-lg">Premium paint partners and authorised dealers</p>
        </motion.div>

        <div className="overflow-hidden">
          <motion.div
            animate={{ x: [0, "-50%"] }}
            transition={{
              x: {
                repeat: Number.POSITIVE_INFINITY,
                repeatType: "loop",
                duration: 40,
                ease: "linear",
              },
            }}
            className="flex items-center space-x-12 whitespace-nowrap"
            style={{ width: "max-content" }}
          >
            {[...brands, ...brands].map((brand, index) => (
              <div key={index} className="flex-shrink-0 flex items-center justify-center" style={{ minWidth: 220 }}>
                <div className="bg-white/10 hover:bg-white/20 transition-all duration-300 rounded-lg p-6 backdrop-blur-sm border border-white/20 flex items-center justify-center h-28">
                  <Image
                    src={brand.src || "/placeholder.svg"}
                    alt={brand.name}
                    width={180}
                    height={60}
                    className="object-contain filter brightness-0 invert"
                  />
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
