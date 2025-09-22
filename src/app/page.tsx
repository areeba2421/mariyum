export default function TravelWebsite() {
  const destinations = [
    { id: 1, name: "Paris, France", img: "paris.jpg" },
    { id: 2, name: "Maldives", img: "maldives.jpg" },
    { id: 3, name: "Tokyo, Japan", img: "tokyo.jpg" },
  ];

  return (
    <div className="bg-gradient-to-br from-blue-50 via-white to-yellow-100 min-h-screen">
      {/* Hero Section */}
      <header className="flex flex-col items-center justify-center py-16 text-center">
        <img
          src="logo.jpg"
          alt="Travel Logo"
          className="w-32 h-32 rounded-full shadow-lg hover:scale-110 transition-transform duration-300"
        />
        <h1 className="text-5xl font-extrabold text-blue-700 mt-6">Explore The World</h1>
        <p className="text-gray-600 text-lg mt-2">
          Discover amazing places & make unforgettable memories
        </p>
        <button className="mt-6 px-6 py-2 bg-blue-600 text-white rounded-xl shadow-md hover:bg-blue-700 hover:scale-105 transition">
          Book Now
        </button>
      </header>

      {/* Featured Destinations */}
      <section className="container mx-auto py-12">
        <h2 className="text-3xl font-bold text-center text-blue-700 mb-8">Top Destinations</h2>
        <div className="grid md:grid-cols-3 gap-8 px-6">
          {destinations.map((place) => (
            <div key={place.id} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition overflow-hidden">
              <img src={place.img} alt={place.name} className="w-full h-48 object-cover" />
              <div className="p-4">
                <h3 className="text-xl font-semibold text-gray-800">{place.name}</h3>
                <button className="mt-3 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition">
                  Visit
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white text-center p-4">
        <p>© 2025 Explore The World. All rights reserved.</p>
      </footer>
    </div>
  );
}
