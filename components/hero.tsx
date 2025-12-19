"use client"

import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

const slides = [
  {
    title: "Premium Paint Solutions",
    subtitle: "for Homes & Businesses",
    tagline: "Smooth Finish. Vibrant Colours. Lasting Protection.",
    image: "/modern-home-interior-with-vibrant-wall-colors.jpg",
    cta: "Explore Products",
  },
  {
    title: "Smooth Finish.",
    subtitle: "Vibrant Colours. Lasting Protection.",
    tagline: "Professional-grade paints for every surface.",
    image: "/professional-painter-applying-paint-to-wall.jpg",
    cta: "Shop Colours",
  },
  {
    title: "Protect & Beautify",
    subtitle: "Interior, Exterior & Industrial Coatings",
    tagline: "Durable solutions for lasting beauty.",
    image: "/beautiful-painted-room-with-elegant-colors.jpg",
    cta: "View Range",
  },
]

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAutoPlay, setIsAutoPlay] = useState(true)

  useEffect(() => {
    if (!isAutoPlay) return
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [isAutoPlay])

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
    setIsAutoPlay(false)
  }

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
    setIsAutoPlay(false)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
    setIsAutoPlay(false)
  }

  return (
    <section id="home" className="relative h-96 md:h-[500px] lg:h-[600px] overflow-hidden bg-gray-900">
      {/* Carousel Container */}
      <div className="relative w-full h-full">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
          >
            {/* Background Image */}
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: `url('${slide.image}')`,
              }}
            />
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent" />

            {/* Content */}
            <div className="relative h-full flex flex-col items-start justify-center px-6 md:px-8 lg:px-12">
              <div className="max-w-2xl animate-fade-up">
                <p className="text-[hsl(var(--accent))] font-medium text-sm md:text-base mb-4 uppercase tracking-wide">
                  {slide.tagline}
                </p>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-3 text-balance leading-tight">
                  {slide.title}
                </h1>
                <p className="text-lg md:text-xl text-gray-100 mb-8 text-balance font-light">{slide.subtitle}</p>
                <button className="bg-[hsl(var(--accent))] hover:bg-opacity-90 text-white px-8 py-3 rounded-lg font-medium transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                  {slide.cta}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 md:left-6 top-1/2 -translate-y-1/2 z-10 bg-white/20 hover:bg-white/40 p-2 md:p-3 rounded-full transition-all duration-300 group"
        aria-label="Previous slide"
        onMouseEnter={() => setIsAutoPlay(false)}
        onMouseLeave={() => setIsAutoPlay(true)}
      >
        <ChevronLeft size={28} className="text-white group-hover:scale-110 transition-transform" />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 md:right-6 top-1/2 -translate-y-1/2 z-10 bg-white/20 hover:bg-white/40 p-2 md:p-3 rounded-full transition-all duration-300 group"
        aria-label="Next slide"
        onMouseEnter={() => setIsAutoPlay(false)}
        onMouseLeave={() => setIsAutoPlay(true)}
      >
        <ChevronRight size={28} className="text-white group-hover:scale-110 transition-transform" />
      </button>

      {/* Dot Indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`rounded-full transition-all duration-300 ${
              index === currentSlide ? "bg-white w-8 h-3" : "bg-white/50 hover:bg-white/70 w-3 h-3"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  )
}
