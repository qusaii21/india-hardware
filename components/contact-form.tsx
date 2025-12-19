"use client"

import type React from "react"
import { useState } from "react"
import { Phone, Mail, MapPin, Clock } from "lucide-react"

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    serviceType: "interior",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    alert("Thank you for your message! We'll get back to you soon.")
    setFormData({ name: "", email: "", phone: "", serviceType: "interior", message: "" })
  }

  const contactInfo = [
    { icon: Phone, label: "Phone", value: "+91 9876543210" },
    { icon: Mail, label: "Email", value: "info@indiahardware.com" },
    { icon: MapPin, label: "Address", value: "123 Paint Street, Mumbai, India" },
    { icon: Clock, label: "Hours", value: "Mon - Fri: 9:00 AM - 6:00 PM" },
  ]

  return (
    <section id="contact" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[hsl(var(--foreground))] mb-4 text-balance">
            Contact Us
          </h2>
          <div className="w-16 h-1.5 bg-[hsl(var(--primary))] mx-auto rounded-full mb-6" />
          <p className="text-lg text-[hsl(var(--foreground))] max-w-2xl mx-auto text-balance font-medium">
            Request a quote or get in touch with our team
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div>
            <h3 className="text-2xl font-bold text-[hsl(var(--foreground))] mb-8">Get in Touch</h3>
            <div className="space-y-6">
              {contactInfo.map((item, index) => {
                const Icon = item.icon
                return (
                  <div key={index} className="flex gap-4">
                    <div className="w-12 h-12 bg-[hsl(var(--primary))] bg-opacity-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      {/* ICON: use text-white so stroke (currentColor) is visible against blue bg */}
                      <Icon
                        size={22}
                        strokeWidth={1.8}
                        className="w-6 h-6 text-white"
                        aria-hidden="true"
                      />
                    </div>
                    <div>
                      <p className="font-semibold text-[hsl(var(--foreground))] text-sm">{item.label}</p>
                      <p className="text-[hsl(var(--foreground))]">{item.value}</p>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Authorized Dealers Badge */}
            <div className="mt-10 p-6 bg-[hsl(var(--primary))] rounded-xl border border-[hsl(var(--primary))] border-opacity-30">
              <p className="text-sm font-semibold text-white mb-2">Authorized Dealer Of:</p>
              <p className="text-white text-sm">Premium Coatings · Elite Paints · Excellence Paints</p>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-[hsl(var(--foreground))] mb-2">
                  Name <span className="text-[hsl(var(--accent))]">*</span>
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 border border-[hsl(var(--border))] rounded-lg focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary))] focus:border-transparent transition-all"
                  placeholder="Your name"
                />
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-[hsl(var(--foreground))] mb-2">
                  Email <span className="text-[hsl(var(--accent))]">*</span>
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 border border-[hsl(var(--border))] rounded-lg focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary))] focus:border-transparent transition-all"
                  placeholder="your@email.com"
                />
              </div>

              {/* Phone */}
              <div>
                <label htmlFor="phone" className="block text-sm font-semibold text-[hsl(var(--foreground))] mb-2">
                  Phone
                </label>
                <input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-3 border border-[hsl(var(--border))] rounded-lg focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary))] focus:border-transparent transition-all"
                  placeholder="+91 9876543210"
                />
              </div>

              {/* Service Type */}
              <div>
                <label htmlFor="service" className="block text-sm font-semibold text-[hsl(var(--foreground))] mb-2">
                  Service Type
                </label>
                <select
                  id="service"
                  value={formData.serviceType}
                  onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                  className="w-full px-4 py-3 border border-[hsl(var(--border))] rounded-lg focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary))] focus:border-transparent transition-all bg-white text-[hsl(var(--foreground))]"
                >
                  <option value="interior">Interior Painting</option>
                  <option value="exterior">Exterior Painting</option>
                  <option value="industrial">Industrial Coating</option>
                  <option value="colormatch">Colour Matching</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-[hsl(var(--foreground))] mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 border border-[hsl(var(--border))] rounded-lg focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary))] focus:border-transparent transition-all resize-none text-[hsl(var(--foreground))]"
                  placeholder="Tell us about your project..."
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-[hsl(var(--accent))] text-white py-3 rounded-lg font-medium hover:bg-opacity-90 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
