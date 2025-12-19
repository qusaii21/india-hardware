export default function BrandsSection() {
  const brands = [
    { id: 1, name: "Premium Coatings" },
    { id: 2, name: "Elite Paints" },
    { id: 3, name: "Color Masters" },
    { id: 4, name: "Pro Finish" },
    { id: 5, name: "Vibrant Hues" },
    { id: 6, name: "Excellence Paints" },
  ]

  return (
    <section id="brands" className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 text-balance">Brands We Work With</h2>
          <div className="w-16 h-1 bg-blue-600 mx-auto rounded-full mb-8" />
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We partner with industry-leading paint manufacturers to bring you the best products
          </p>
        </div>

        {/* Brands Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {brands.map((brand) => (
            <div
              key={brand.id}
              className="bg-white rounded-lg border border-gray-200 p-6 flex items-center justify-center hover:shadow-md hover:border-blue-300 transition-all duration-300 cursor-pointer h-32"
            >
              <div className="text-center">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-200 to-blue-300 rounded-lg mx-auto mb-3" />
                <p className="text-sm font-semibold text-gray-700 text-balance">{brand.name}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
