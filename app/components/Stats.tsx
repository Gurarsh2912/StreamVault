const stats = [
  {
    number: "1080p+",
    label: "Video delivery",
    description: "Optimized through ImageKit",
  },
  {
    number: "24 / 7",
    label: "Cloud access",
    description: "Your library stays available",
  },
  {
    number: "1",
    label: "Unified library",
    description: "Upload, browse and watch",
  },
];

export default function Stats() {
  return (
    <section className="border-y border-white/10 bg-zinc-900/40">
      <div className="mx-auto grid max-w-7xl md:grid-cols-3">
        {stats.map((stat, index) => (
          <div
            key={stat.label}
            className={`px-8 py-12 ${
              index !== stats.length - 1
                ? "border-b border-white/10 md:border-b-0 md:border-r"
                : ""
            }`}
          >
            <p className="text-4xl font-semibold tracking-tight text-white">
              {stat.number}
            </p>

            <p className="mt-4 font-medium text-zinc-300">
              {stat.label}
            </p>

            <p className="mt-1 text-sm text-zinc-600">
              {stat.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}