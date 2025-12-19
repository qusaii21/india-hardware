"use client"

import { useState } from "react"
import { Palette, Home, Building2, Brush, Droplets, Shield } from "lucide-react"

const paintTypes = [
  {
    id: 1,
    title: "Interior Emulsion",
    description: "Washable & low-odor finishes for beautiful interiors",
    icon: Home,
    category: "interior",
    image: "/interior-emulsion-paint-living-room.jpg",
  },
  {
    id: 2,
    title: "Exterior Weatherproof",
    description: "Crack-resistant & UV-stable protection",
    icon: Building2,
    category: "exterior",
    image: "/exterior-weatherproof-paint-building.jpg",
  },
  {
    id: 3,
    title: "Enamel Paints",
    description: "Glossy finishes for doors, trims & metal surfaces",
    icon: Brush,
    category: "interior",
    image: "/enamel-paint-glossy-finish-door.jpg",
  },
  {
    id: 4,
    title: "Primer & Undercoats",
    description: "Ensures best adhesion & coverage for any surface",
    icon: Palette,
    category: "primer",
    image: "/primer-undercoat-paint-preparation.jpg",
  },
  {
    id: 5,
    title: "Industrial Coatings",
    description: "Heavy-duty protection for metal & concrete",
    icon: Droplets,
    category: "industrial",
    image: "/industrial-coating-metal-protection.jpg",
  },
  {
    id: 6,
    title: "Waterproofing Solutions",
    description: "Basements, terraces & metal protection",
    icon: Shield,
    category: "protective",
    image: "/waterproofing-paint-protection-basement.jpg",
  },
]

const categories = ["All", "Interior", "Exterior", "Industrial", "Protective"]

export default function PaintsSection() {
  const [activeFilter, setActiveFilter] = useState("All")

  const filtered =
    activeFilter === "All" ? paintTypes : paintTypes.filter((p) => p.category === activeFilter.toLowerCase())

  return (
    <section id="paints" className="py-20 md:py-28 bg-[hsl(var(--muted))]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[hsl(var(--foreground))] mb-4 text-balance">
            Types of Paints
          </h2>
          <div className="w-16 h-1.5 bg-[hsl(var(--accent))] mx-auto rounded-full mb-6" />
          <p className="text-lg text-[hsl(var(--foreground))] max-w-2xl mx-auto text-balance">
            Explore our comprehensive range of premium paint solutions for every need
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap justify-center gap-3 mb-12 md:mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-5 py-2.5 rounded-full font-medium text-sm transition-all duration-300 ${
                activeFilter === cat
                  ? "bg-[hsl(var(--primary))] text-white shadow-lg scale-105"
                  : "bg-white text-[hsl(var(--foreground))] border border-[hsl(var(--border))] hover:border-[hsl(var(--primary))]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((paint, index) => {
            const Icon = paint.icon
            return (
              <div
                key={paint.id}
                className="bg-white rounded-xl border border-[hsl(var(--border))] overflow-hidden hover:shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer group flex flex-col"
                style={{
                  animationDelay: `${index * 100}ms`,
                }}
              >
                <div className="w-full h-48 overflow-hidden bg-[hsl(var(--muted))]">
                  <img
                    src={paint.image || "/placeholder.svg"}
                    alt={paint.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>

                {/* Content section */}
                <div className="p-8 flex-1 flex flex-col">
                  <div className="w-12 h-12 bg-gradient-to-br from-[hsl(var(--primary))] to-[hsl(var(--accent))] rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-[hsl(var(--foreground))] mb-3">{paint.title}</h3>
                  <p className="text-[hsl(var(--foreground))] mb-6 leading-relaxed flex-1">{paint.description}</p>
                  <button className="text-[hsl(var(--primary))] font-semibold text-sm hover:text-[hsl(var(--accent))] transition-colors flex items-center gap-2 group">
                    Learn more
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
