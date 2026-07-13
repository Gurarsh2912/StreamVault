import { Cloud, ShieldCheck, Video } from "lucide-react";

const features = [
  {
    icon: Video,
    title: "Fast Uploads",
    desc: "Upload videos directly to ImageKit with optimized delivery.",
  },
  {
    icon: Cloud,
    title: "Cloud Storage",
    desc: "Secure cloud-based media hosting with high availability.",
  },
  {
    icon: ShieldCheck,
    title: "Authentication",
    desc: "Protected routes powered by NextAuth authentication.",
  },
];

export default function Features() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <div className="mb-16 text-center">
        <h2 className="text-4xl font-bold">Why StreamVault?</h2>
        <p className="mt-4 text-gray-400">
          Built with modern technologies for speed, security and scalability.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        {features.map((feature) => {
          const Icon = feature.icon;

          return (
            <div
              key={feature.title}
              className="rounded-3xl border border-white/10 bg-white/5 p-8 transition hover:-translate-y-2 hover:border-violet-500"
            >
              <Icon className="mb-6 text-violet-400" size={40} />

              <h3 className="mb-4 text-2xl font-bold">{feature.title}</h3>

              <p className="text-gray-400">{feature.desc}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}