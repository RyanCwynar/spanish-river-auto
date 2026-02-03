"use client";

import { useState } from "react";

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      {/* Demo Banner */}
      <div className="demo-banner fixed top-0 left-0 right-0 bg-amber-500 text-white text-center py-2 px-4 text-sm font-medium z-50">
        ✨ This is a free redesign mockup created by Byldr —{" "}
        <a href="https://ryancwynar.github.io" className="underline">
          Learn More
        </a>
      </div>

      {/* Navigation */}
      <nav className="fixed top-8 left-0 right-0 bg-slate-900/95 backdrop-blur-sm z-40 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <span className="text-xl font-bold text-red-500">Spanish River</span>
              <span className="hidden sm:inline text-xl font-bold text-white ml-2">Auto Repair</span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <a href="#services" className="text-gray-300 hover:text-white transition">Services</a>
              <a href="#about" className="text-gray-300 hover:text-white transition">About</a>
              <a href="#reviews" className="text-gray-300 hover:text-white transition">Reviews</a>
              <a href="#contact" className="text-gray-300 hover:text-white transition">Contact</a>
            </div>

            <a 
              href="tel:5613956968" 
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-semibold transition text-sm whitespace-nowrap"
            >
              (561) 395-6968
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-red-900/20"></div>
        <div className="relative max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-red-600/20 border border-red-500/30 rounded-full px-4 py-2 mb-6">
            <span className="text-red-400 text-sm font-medium">🏆 Serving Boca Raton Since 1987</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Family-Owned
            <span className="text-red-500 block">Auto Repair Experts</span>
          </h1>
          
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            ASE Master Certified mechanics specializing in domestic &amp; import cars, muscle cars, 
            collectibles, and hot rods. Where honesty and integrity still have meaning.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="tel:5613956968" 
              className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition flex items-center justify-center gap-2"
            >
              📞 Call Now: (561) 395-6968
            </a>
            <a 
              href="#services" 
              className="border border-slate-600 hover:border-red-500 text-white px-8 py-4 rounded-lg font-semibold text-lg transition"
            >
              View Services
            </a>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-12 bg-slate-800/50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="p-4">
              <div className="text-3xl mb-2">🔧</div>
              <div className="font-bold text-lg">ASE Master</div>
              <div className="text-gray-400 text-sm">Certified Mechanics</div>
            </div>
            <div className="p-4">
              <div className="text-3xl mb-2">⭐</div>
              <div className="font-bold text-lg">A+ Rated</div>
              <div className="text-gray-400 text-sm">Trusted Service</div>
            </div>
            <div className="p-4">
              <div className="text-3xl mb-2">👨‍👦</div>
              <div className="font-bold text-lg">Family Owned</div>
              <div className="text-gray-400 text-sm">Since 1987</div>
            </div>
            <div className="p-4">
              <div className="text-3xl mb-2">🏎️</div>
              <div className="font-bold text-lg">Muscle Cars</div>
              <div className="text-gray-400 text-sm">& Hot Rods</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4 bg-slate-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Services</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              From routine maintenance to complete engine rebuilds, we handle it all with expertise and care.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: "🔧", title: "General Repairs", desc: "Complete diagnostic and repair services for all makes and models" },
              { icon: "🛢️", title: "Oil Changes", desc: "Quick, quality oil changes with premium synthetic options" },
              { icon: "🔴", title: "Brake Service", desc: "Brake inspection, repair, and replacement for safe stopping" },
              { icon: "❄️", title: "A/C Service", desc: "Air conditioning diagnosis, repair, and recharge" },
              { icon: "⚡", title: "Electrical", desc: "Battery, alternator, starter, and electrical system repairs" },
              { icon: "🏎️", title: "Performance", desc: "Muscle car restoration and hot rod builds" },
            ].map((service, i) => (
              <div key={i} className="bg-slate-800 rounded-xl p-6 hover:bg-slate-700 transition border border-slate-700">
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                <p className="text-gray-400">{service.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-gradient-to-r from-red-900/30 to-slate-800 rounded-xl p-8 border border-red-900/30">
            <h3 className="text-2xl font-bold mb-4 text-center">Vehicles We Service</h3>
            <div className="flex flex-wrap justify-center gap-4 text-gray-300">
              <span className="bg-slate-700 px-4 py-2 rounded-full">Domestic Cars</span>
              <span className="bg-slate-700 px-4 py-2 rounded-full">Import Cars</span>
              <span className="bg-slate-700 px-4 py-2 rounded-full">Light Trucks</span>
              <span className="bg-slate-700 px-4 py-2 rounded-full">SUVs</span>
              <span className="bg-slate-700 px-4 py-2 rounded-full">Muscle Cars</span>
              <span className="bg-slate-700 px-4 py-2 rounded-full">Collectibles</span>
              <span className="bg-slate-700 px-4 py-2 rounded-full">Hot Rods</span>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 bg-slate-800">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Meet the Sowley Family
              </h2>
              <p className="text-gray-300 mb-4">
                My name is Glenn Sowley. I&apos;ve been interested in cars since I was a kid - 
                my dad used to take me to the Stock Car Races at Freeport Stadium when I was 
                10 years old, and that&apos;s what got me hooked on racing and cars.
              </p>
              <p className="text-gray-300 mb-4">
                At 16, I rebuilt the engine on my &apos;57 Chevy myself. By 26, I was ASE Master 
                Certified. After relocating from Long Island to Florida in 1987, my son Roger 
                and I bought Spanish River Auto in 2007.
              </p>
              <p className="text-gray-300 mb-6">
                We&apos;re car enthusiasts, racers, and mechanics who genuinely enjoy what we do 
                and the people we help. When you call, you&apos;ll get either Glenn or Roger - 
                we both sound identical on the phone!
              </p>
              <div className="flex items-center gap-4">
                <div className="bg-red-600 text-white px-6 py-3 rounded-lg font-bold">
                  35+ Years Experience
                </div>
              </div>
            </div>
            <div className="bg-slate-700 rounded-xl p-8 border border-slate-600">
              <div className="text-6xl text-center mb-4">🏁</div>
              <h3 className="text-xl font-bold text-center mb-4">Racing Heritage</h3>
              <p className="text-gray-400 text-center">
                Check out Roger in our award-winning 1971 Chevelle and our &apos;67 Camaro drag car. 
                We bring the same passion for performance to every vehicle we service.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-20 px-4 bg-slate-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">What Our Customers Say</h2>
            <div className="flex items-center justify-center gap-2">
              <span className="text-yellow-400 text-2xl">★★★★★</span>
              <span className="text-gray-400">A+ Rated Shop</span>
            </div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                text: "Glenn and Roger are honest, professional, and do excellent work. They've been servicing my family's cars for years. Wouldn't trust anyone else!",
                author: "Mike R.",
                location: "Boca Raton"
              },
              {
                text: "Finally found a mechanic I can trust. No upselling, fair prices, and they actually explain what's wrong with your car.",
                author: "Sarah T.",
                location: "Delray Beach"
              },
              {
                text: "These guys know muscle cars inside and out. Had them work on my '69 Camaro and it runs like a dream. True car enthusiasts.",
                author: "Dave M.",
                location: "Pompano Beach"
              }
            ].map((review, i) => (
              <div key={i} className="bg-slate-800 rounded-xl p-6 border border-slate-700">
                <div className="text-yellow-400 mb-4">★★★★★</div>
                <p className="text-gray-300 mb-4">&ldquo;{review.text}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center font-bold">
                    {review.author[0]}
                  </div>
                  <div>
                    <div className="font-semibold">{review.author}</div>
                    <div className="text-gray-400 text-sm">{review.location}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 bg-slate-800">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Contact Us</h2>
              <p className="text-gray-300 mb-8">
                Located in East Boca Raton, just a few blocks from I-95, Federal Hwy, A1A, 
                and the Intracoastal Waterway.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="text-2xl">📍</div>
                  <div>
                    <div className="font-semibold">Address</div>
                    <div className="text-gray-400">4000 NW 1st Ave<br/>Boca Raton, FL 33431</div>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="text-2xl">📞</div>
                  <div>
                    <div className="font-semibold">Phone</div>
                    <a href="tel:5613956968" className="text-red-400 hover:text-red-300">(561) 395-6968</a>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="text-2xl">🕐</div>
                  <div>
                    <div className="font-semibold">Hours</div>
                    <div className="text-gray-400">Mon-Fri: 8:00 AM - 5:00 PM<br/>Saturday: By Appointment</div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-slate-900 rounded-xl p-8 border border-slate-700">
              <h3 className="text-xl font-bold mb-6">Ready to Get Started?</h3>
              <p className="text-gray-400 mb-6">
                For immediate assistance, please give us a call. We&apos;re happy to discuss 
                your vehicle&apos;s needs and schedule an appointment.
              </p>
              <a 
                href="tel:5613956968" 
                className="block bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition text-center mb-4"
              >
                📞 Call (561) 395-6968
              </a>
              <a 
                href="https://maps.google.com/?q=4000+NW+1st+Ave+Boca+Raton+FL+33431" 
                target="_blank"
                rel="noopener noreferrer"
                className="block border border-slate-600 hover:border-red-500 text-white px-8 py-4 rounded-lg font-semibold text-lg transition text-center"
              >
                📍 Get Directions
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 py-12 px-4 border-t border-slate-800">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div>
              <span className="text-xl font-bold text-red-500">Spanish River</span>
              <span className="text-xl font-bold text-white ml-2">Auto Repair</span>
              <p className="text-gray-400 text-sm mt-2">
                &ldquo;Where Honesty and Integrity Still Have Meaning&rdquo;
              </p>
            </div>
            <div className="text-gray-400 text-sm text-center md:text-right">
              <p>4000 NW 1st Ave, Boca Raton, FL 33431</p>
              <p>(561) 395-6968</p>
            </div>
          </div>
        </div>
      </footer>

      {/* Tracking Pixel */}
      <script
        dangerouslySetInnerHTML={{
          __html: `
            (function() {
              const params = new URLSearchParams(window.location.search);
              const ref = params.get('ref');
              if (ref) {
                const img = new Image();
                img.src = 'https://convex-actions.byldr.co/track?ref=' + encodeURIComponent(ref) + '&url=' + encodeURIComponent(window.location.href);
              }
            })();
          `,
        }}
      />
    </div>
  );
}
