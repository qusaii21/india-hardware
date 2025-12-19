import { Droplet, Shield, Users, Check } from "lucide-react"

export default function AboutSection() {
  const highlights = [
    {
      icon: Droplet,
      title: "Wide Range",
      description: "Interior, exterior, primers & industrial coatings",
    },
    {
      icon: Shield,
      title: "Quality-Tested",
      description: "Long-lasting finishes backed by expertise",
    },
    {
      icon: Users,
      title: "Expert Support",
      description: "Professional guidance & colour-matching services",
    },
  ]

  return (
    <section id="about" className="py-20 md:py-32 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-[hsl(var(--primary))]/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className="text-center mb-20">
          <span className="inline-block px-4 py-2 bg-[hsl(var(--primary))]/10 text-[hsl(var(--primary))] rounded-full text-sm font-semibold mb-4">
            Established 1989
          </span>
          <h2 className="text-5xl md:text-6xl font-bold text-[hsl(var(--foreground))] mb-6 text-balance">
            About India Hardware
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Your trusted partner for premium paint solutions across India
          </p>
        </div>

        {/* Main Content - Bento Grid Style */}
        <div className="grid md:grid-cols-12 gap-6 mb-12">
          {/* Large Image Card */}
          <div className="md:col-span-7 relative h-[400px] md:h-[500px] rounded-3xl overflow-hidden group">
            <img 
              src="/professional-paint-store-interior.jpg" 
              alt="India Hardware store" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
              <h3 className="text-3xl font-bold mb-2">35+ Years of Excellence</h3>
              <p className="text-white/90 text-lg">Delivering quality paints and expert service since 1989</p>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="md:col-span-5 grid grid-rows-2 gap-6">
            <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="text-5xl font-bold text-[hsl(var(--primary))] mb-2">10,000+</div>
              <div className="text-gray-600 text-lg">Happy Customers</div>
              <p className="text-gray-500 text-sm mt-2">Homeowners and contractors trust us for their projects</p>
            </div>
            <div className="bg-gradient-to-br from-[hsl(var(--primary))] to-blue-600 rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="text-5xl font-bold text-white mb-2">500+</div>
              <div className="text-white/95 text-lg">Premium Products</div>
              <p className="text-white/80 text-sm mt-2">Curated selection from leading manufacturers</p>
            </div>
          </div>
        </div>

        {/* Features Grid - Modern Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {highlights.map((item, index) => {
            const Icon = item.icon
            return (
              <div
                key={index}
                className="group bg-white rounded-3xl p-8 shadow-lg border border-gray-100 hover:shadow-2xl hover:border-[hsl(var(--primary))] transition-all duration-300 hover:-translate-y-2"
              >
                <div className="flex flex-col">
                  <div className="w-16 h-16 bg-gradient-to-br from-[hsl(var(--primary))] to-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300 shadow-lg">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-[hsl(var(--foreground))] mb-3">{item.title}</h3>
                  <p className="text-gray-600 text-lg leading-relaxed">{item.description}</p>
                </div>
              </div>
            )
          })}
        </div>

        {/* Why Choose Us - Split Design */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Left Card */}
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-10 shadow-2xl">
            <h3 className="text-3xl font-bold text-white mb-8">Why Choose Us?</h3>
            <ul className="space-y-5">
              {[
                "Premium quality at competitive prices",
                "Expert advice and professional support",
                "Fast and reliable delivery across India",
                "Comprehensive product warranties",
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-4 group">
                  <div className="w-6 h-6 bg-[hsl(var(--primary))] rounded-lg flex items-center justify-center flex-shrink-0 mt-1 group-hover:scale-110 transition-transform">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-white/95 text-lg leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Card */}
          <div className="bg-gradient-to-br from-[hsl(var(--primary))] to-blue-600 rounded-3xl p-10 shadow-2xl">
            <h3 className="text-3xl font-bold text-white mb-6">Our Promise</h3>
            <p className="text-white/95 leading-relaxed mb-6 text-lg">
              Every product we offer is carefully selected to meet the highest standards of quality and durability. We
              stand behind our paints with comprehensive warranties and exceptional customer service.
            </p>
            <p className="text-white/95 leading-relaxed text-lg mb-8">
              Since 1989, we've been trusted by homeowners, designers, and contractors across India to deliver
              finishes that don't just look beautiful—they last.
            </p>
            <div className="flex flex-wrap gap-3">
              <span className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm">Quality Assured</span>
              <span className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm">Expert Team</span>
              <span className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm">35+ Years</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
