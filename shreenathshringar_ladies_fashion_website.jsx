export default function ShreenathShringarWebsite() {
  const products = [
    {
      id: 1,
      name: 'Royal Banarasi Silk Saree',
      category: 'Saree',
      price: '₹4,999',
      image:
        'https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=1200&auto=format&fit=crop',
    },
    {
      id: 2,
      name: 'Luxury Wedding Saree',
      category: 'Saree',
      price: '₹6,499',
      image:
        'https://images.unsplash.com/photo-1595341595379-cf0f0f6f1d8c?q=80&w=1200&auto=format&fit=crop',
    },
    {
      id: 3,
      name: 'Designer Party Wear Suit',
      category: 'Suit',
      price: '₹3,299',
      image:
        'https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=1200&auto=format&fit=crop',
    },
    {
      id: 4,
      name: 'Festive Anarkali Suit',
      category: 'Suit',
      price: '₹2,899',
      image:
        'https://images.unsplash.com/photo-1618886614638-80e3c103d31a?q=80&w=1200&auto=format&fit=crop',
    },
  ];

  return (
    <div className="min-h-screen bg-[#fff8f8] text-gray-800 font-sans">
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-md border-b border-pink-100">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-pink-700 tracking-wide">
              Shreenath Shringar
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              Luxury Sarees & Designer Suits
            </p>
          </div>

          <nav className="hidden md:flex gap-8 text-lg font-medium">
            <a href="#home" className="hover:text-pink-600 transition">Home</a>
            <a href="#collection" className="hover:text-pink-600 transition">Collections</a>
            <a href="#luxury" className="hover:text-pink-600 transition">Luxury</a>
            <a href="#contact" className="hover:text-pink-600 transition">Contact</a>
          </nav>

          <div className="flex items-center gap-4">
            <button className="bg-pink-600 text-white px-5 py-2 rounded-full hover:bg-pink-700 transition">
              Login
            </button>
            <button className="border border-pink-600 text-pink-600 px-5 py-2 rounded-full hover:bg-pink-50 transition">
              Cart (2)
            </button>
          </div>
        </div>
      </header>

      <section
        id="home"
        className="relative h-[700px] bg-cover bg-center flex items-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1600&auto=format&fit=crop')",
        }}
      >
        <div className="absolute inset-0 bg-black/55"></div>

        <div className="relative max-w-7xl mx-auto px-6 text-white">
          <div className="max-w-3xl">
            <p className="uppercase tracking-[6px] text-pink-200 text-sm mb-4">
              Premium Fashion Brand
            </p>

            <h2 className="text-5xl md:text-7xl font-bold leading-tight">
              Elegant Fashion For Modern Women
            </h2>

            <p className="mt-6 text-lg md:text-xl text-gray-200 leading-relaxed">
              Explore handcrafted sarees, festive ethnic wear, and luxury
              designer suits curated for weddings, celebrations, and timeless
              elegance.
            </p>

            <div className="flex flex-wrap gap-4 mt-10">
              <button className="bg-pink-600 hover:bg-pink-700 px-8 py-4 rounded-full text-lg font-semibold transition shadow-2xl">
                Shop Now
              </button>

              <button className="bg-white/10 backdrop-blur-md border border-white/30 hover:bg-white/20 px-8 py-4 rounded-full text-lg font-semibold transition">
                View Collections
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8 text-center">
          <div className="p-8 rounded-3xl bg-pink-50 shadow-sm">
            <h3 className="text-4xl font-bold text-pink-700">500+</h3>
            <p className="mt-2 text-gray-600">Luxury Products</p>
          </div>

          <div className="p-8 rounded-3xl bg-pink-50 shadow-sm">
            <h3 className="text-4xl font-bold text-pink-700">10k+</h3>
            <p className="mt-2 text-gray-600">Happy Customers</p>
          </div>

          <div className="p-8 rounded-3xl bg-pink-50 shadow-sm">
            <h3 className="text-4xl font-bold text-pink-700">100%</h3>
            <p className="mt-2 text-gray-600">Secure Payments</p>
          </div>

          <div className="p-8 rounded-3xl bg-pink-50 shadow-sm">
            <h3 className="text-4xl font-bold text-pink-700">24/7</h3>
            <p className="mt-2 text-gray-600">Customer Support</p>
          </div>
        </div>
      </section>

      <section id="collection" className="max-w-7xl mx-auto py-20 px-6">
        <div className="text-center mb-14">
          <p className="text-pink-600 uppercase tracking-[4px] text-sm">
            Trending Collections
          </p>

          <h2 className="text-5xl font-bold mt-4 text-gray-900">
            Featured Products
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="group bg-white rounded-[30px] overflow-hidden shadow-lg hover:shadow-2xl transition duration-500"
            >
              <div className="overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-96 w-full object-cover group-hover:scale-110 transition duration-700"
                />
              </div>

              <div className="p-6">
                <p className="text-pink-600 font-medium text-sm uppercase tracking-wide">
                  {product.category}
                </p>

                <h3 className="text-2xl font-semibold mt-2">
                  {product.name}
                </h3>

                <div className="flex items-center justify-between mt-6">
                  <p className="text-2xl font-bold text-pink-700">
                    {product.price}
                  </p>

                  <button className="bg-pink-600 text-white px-5 py-3 rounded-xl hover:bg-pink-700 transition">
                    Add To Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section
        id="luxury"
        className="py-24 px-6 bg-gradient-to-r from-pink-700 via-rose-600 to-pink-700 text-white"
      >
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="uppercase tracking-[5px] text-pink-200 text-sm">
              Luxury Collection
            </p>

            <h2 className="text-5xl font-bold mt-5 leading-tight">
              Premium Ethnic Fashion Crafted With Elegance
            </h2>

            <p className="mt-6 text-lg text-pink-100 leading-relaxed">
              Our exclusive collections combine modern trends with traditional
              craftsmanship to create timeless fashion pieces for every woman.
            </p>

            <div className="flex gap-5 mt-10 flex-wrap">
              <button className="bg-white text-pink-700 px-8 py-4 rounded-full text-lg font-semibold hover:bg-pink-100 transition">
                Explore Luxury
              </button>

              <button className="border border-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white/10 transition">
                Book Consultation
              </button>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-[40px] p-10 border border-white/20 shadow-2xl">
            <h3 className="text-3xl font-bold mb-8">Secure Checkout</h3>

            <div className="space-y-5">
              <input
                type="text"
                placeholder="Cardholder Name"
                className="w-full bg-white/20 border border-white/20 rounded-2xl px-5 py-4 placeholder:text-pink-100 text-white focus:outline-none"
              />

              <input
                type="text"
                placeholder="Card Number"
                className="w-full bg-white/20 border border-white/20 rounded-2xl px-5 py-4 placeholder:text-pink-100 text-white focus:outline-none"
              />

              <div className="grid grid-cols-2 gap-5">
                <input
                  type="text"
                  placeholder="MM/YY"
                  className="w-full bg-white/20 border border-white/20 rounded-2xl px-5 py-4 placeholder:text-pink-100 text-white focus:outline-none"
                />

                <input
                  type="text"
                  placeholder="CVV"
                  className="w-full bg-white/20 border border-white/20 rounded-2xl px-5 py-4 placeholder:text-pink-100 text-white focus:outline-none"
                />
              </div>

              <button className="w-full bg-white text-pink-700 py-4 rounded-2xl text-lg font-bold hover:bg-pink-100 transition">
                Pay Securely
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto text-center">
          <p className="uppercase tracking-[5px] text-pink-600 text-sm">
            Trusted Payments
          </p>

          <h2 className="text-5xl font-bold mt-4 text-gray-900">
            Payment Gateway Integration
          </h2>

          <div className="grid md:grid-cols-3 gap-8 mt-14">
            <div className="p-10 rounded-3xl bg-pink-50 shadow-lg">
              <h3 className="text-2xl font-bold text-pink-700">Razorpay</h3>
              <p className="mt-4 text-gray-600 leading-relaxed">
                Accept UPI, Credit Card, Debit Card, Wallets, and Net Banking.
              </p>
            </div>

            <div className="p-10 rounded-3xl bg-pink-50 shadow-lg">
              <h3 className="text-2xl font-bold text-pink-700">WhatsApp Orders</h3>
              <p className="mt-4 text-gray-600 leading-relaxed">
                Customers can place instant orders directly via WhatsApp.
              </p>
            </div>

            <div className="p-10 rounded-3xl bg-pink-50 shadow-lg">
              <h3 className="text-2xl font-bold text-pink-700">Admin Dashboard</h3>
              <p className="mt-4 text-gray-600 leading-relaxed">
                Manage products, customers, inventory, and orders easily.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="max-w-6xl mx-auto py-20 px-6">
        <div className="bg-white rounded-[40px] shadow-2xl p-12 border border-pink-100">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <p className="uppercase tracking-[4px] text-pink-600 text-sm">
                Contact Us
              </p>

              <h2 className="text-5xl font-bold mt-4 text-gray-900">
                Connect With Shreenath Shringar
              </h2>

              <p className="mt-6 text-lg text-gray-600 leading-relaxed">
                Reach out for custom bridal collections, festive fashion, or
                luxury ethnic styling consultations.
              </p>

              <div className="mt-10 space-y-5 text-lg">
                <p>📍 Delhi, India</p>
                <p>📞 +91 98765 43210</p>
                <p>✉️ support@shreenathshringar.com</p>
              </div>
            </div>

            <form className="space-y-6">
              <input
                type="text"
                placeholder="Full Name"
                className="w-full border border-pink-200 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-pink-500"
              />

              <input
                type="email"
                placeholder="Email Address"
                className="w-full border border-pink-200 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-pink-500"
              />

              <textarea
                rows="6"
                placeholder="Your Message"
                className="w-full border border-pink-200 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-pink-500"
              ></textarea>

              <button className="bg-pink-600 text-white px-8 py-4 rounded-2xl text-lg font-semibold hover:bg-pink-700 transition">
                Send Inquiry
              </button>
            </form>
          </div>
        </div>
      </section>

      <footer className="bg-black text-gray-300 py-10 text-center">
        <h3 className="text-3xl font-bold text-white">
          Shreenath Shringar
        </h3>

        <p className="mt-3 text-gray-400">
          Luxury Premium Fashion Brand for Elegant Women
        </p>

        <p className="mt-6 text-sm text-gray-500">
          © 2026 Shreenath Shringar. All Rights Reserved.
        </p>
      </footer>
    </div>
  );
}
