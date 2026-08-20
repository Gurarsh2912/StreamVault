import {
  CloudUpload,
  LockKeyhole,
  MonitorPlay,
  ArrowUpRight,
} from "lucide-react";

const features = [
  {
    number: "01",
    icon: CloudUpload,
    title: "Upload without friction",
    description:
      "Send videos directly to ImageKit and let the delivery pipeline handle optimization and playback.",
  },
  {
    number: "02",
    icon: MonitorPlay,
    title: "A library that stays simple",
    description:
      "Browse everything you've uploaded through a clean interface without digging through storage buckets.",
  },
  {
    number: "03",
    icon: LockKeyhole,
    title: "Your account, your media",
    description:
      "Authentication keeps your experience personal while protected routes control access to private actions.",
  },
];

export default function Features() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-28">

      <div className="grid gap-14 lg:grid-cols-[0.7fr_1.3fr]">

        {/* Heading */}
        <div>
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-violet-400">
            Why I built it
          </p>

          <h2 className="max-w-sm text-4xl font-semibold tracking-tight text-white">
            Video hosting should feel boringly simple.
          </h2>

          <p className="mt-6 max-w-sm leading-7 text-zinc-500">
            StreamVault focuses on the things that matter: getting a video
            uploaded, finding it later, and playing it reliably.
          </p>
        </div>

        {/* Features */}
        <div className="border-t border-white/10">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="group grid gap-6 border-b border-white/10 py-8 transition md:grid-cols-[70px_1fr_50px]"
              >
                <span className="text-sm text-zinc-600">
                  {feature.number}
                </span>

                <div>
                  <div className="mb-4 flex items-center gap-3">
                    <Icon
                      size={21}
                      className="text-violet-400"
                    />

                    <h3 className="text-xl font-medium text-zinc-100">
                      {feature.title}
                    </h3>
                  </div>

                  <p className="max-w-xl leading-7 text-zinc-500">
                    {feature.description}
                  </p>
                </div>

                <div className="hidden items-center justify-end md:flex">
                  <ArrowUpRight
                    size={20}
                    className="text-zinc-700 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-zinc-300"
                  />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}