const stats = [
  {
    number: "100+",
    label: "Videos Uploaded",
  },
  {
    number: "24/7",
    label: "Cloud Availability",
  },
  {
    number: "100%",
    label: "Secure Authentication",
  },
];

export default function Stats() {
  return (
    <section className="bg-white/5 py-20">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 text-center md:grid-cols-3">
        {stats.map((stat) => (
          <div key={stat.label}>
            <h3 className="text-5xl font-bold text-violet-400">
              {stat.number}
            </h3>

            <p className="mt-3 text-gray-400">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}