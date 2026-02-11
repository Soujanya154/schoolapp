import Hero from "./components/Hero";

export default function HomePage() {
  return (
    <main>
      {/* Hero Section */}
      <Hero />

      {/* Campus Images */}
      <section className="py-16 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-semibold text-center mb-10">
          Our Campus
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            "https://images.unsplash.com/photo-1588072432836-e10032774350",
            "https://images.unsplash.com/photo-1509062522246-3755977927d7",
            "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f",
          ].map((img, i) => (
            <div key={i} className="rounded-lg overflow-hidden shadow">
              <img
                src={img}
                alt="School"
                className="h-48 w-full object-cover"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Our School */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-semibold text-center mb-10">
            Why Choose Our School
          </h2>

          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="font-semibold mb-2">Experienced Faculty</h3>
              <p className="text-gray-600 text-sm">
                Highly qualified teachers with years of experience.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="font-semibold mb-2">Modern Infrastructure</h3>
              <p className="text-gray-600 text-sm">
                Smart classrooms and well-equipped labs.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="font-semibold mb-2">Holistic Development</h3>
              <p className="text-gray-600 text-sm">
                Equal focus on academics, sports, and values.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
