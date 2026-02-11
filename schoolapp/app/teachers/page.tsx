export default function TeachersPage() {
  const teachers = [
    { name: "Dr. S. Rao", role: "Principal" },
    { name: "Ms. Anjali", role: "Mathematics Teacher" },
    { name: "Mr. Kumar", role: "Science Teacher" },
  ];

  return (
    <section className="max-w-5xl mx-auto px-6 py-16">
      <h1 className="text-3xl font-bold mb-8 text-blue-800">
        Our Faculty
      </h1>

      <div className="grid md:grid-cols-3 gap-6">
        {teachers.map((t, i) => (
          <div key={i} className="bg-white shadow p-6 rounded-lg text-center">
            <h2 className="font-semibold">{t.name}</h2>
            <p className="text-gray-600">{t.role}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
