import { connectToDatabase } from "@/lib/db";
import Video from "@/models/Video";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, BadgeCheck } from "lucide-react";

export default async function VideoPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await connectToDatabase();

  const { id } = await params;

const video = await Video.findOneAndUpdate(
  { _id: id },
  { $inc: { views: 1 } },
  { returnDocument: "after" }
).lean();

if (!video) {
  notFound();
}
  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-950 via-black to-zinc-950 text-white">
      <div className="mx-auto max-w-6xl px-6 py-10">

        {/* Back Button */}
        <Link
          href="/videos"
          className="mb-8 inline-flex items-center gap-2 text-violet-400 transition hover:text-violet-300"
        >
          <ArrowLeft size={18} />
          Back to Videos
        </Link>

        {/* Video Player */}
        <div className="overflow-hidden rounded-3xl border border-white/10 bg-zinc-900 shadow-2xl shadow-violet-500/10">
          <video
            src={video.videoUrl}
            controls
            className="w-full"
            poster={video.thumbnailUrl || undefined}
          />
        </div>

        {/* Title */}
        <h1 className="mt-8 text-4xl font-bold">
          {video.title}
        </h1>

        {/* Metadata */}
        <div className="mt-8 flex flex-col gap-6 rounded-2xl border border-white/10 bg-zinc-900/60 p-6 md:flex-row md:items-center md:justify-between">

  {/* Left */}
  <div className="flex items-center gap-4">

    {video.uploaderImage ? (
      <img
        src={video.uploaderImage}
        alt={video.uploaderName}
        className="h-14 w-14 rounded-full object-cover"
      />
    ) : (
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-violet-600 text-xl font-bold">
        {video.uploaderName?.charAt(0)}
      </div>
    )}

    <div>
      <h3 className="text-lg font-semibold">
        {video.uploaderName}
      </h3>

      <p className="text-sm text-zinc-400">
        {video.uploaderEmail}
      </p>
    </div>

  </div>

  {/* Right */}
  <div className="flex flex-wrap gap-8 text-zinc-300">

    <div>
      <p className="text-2xl font-bold">{video.views}</p>
      <span className="text-sm text-zinc-500">Views</span>
    </div>


    <div>
      <p className="text-lg font-semibold">
        {video.createdAt
          ? new Date(video.createdAt).toLocaleDateString()
          : "-"}
      </p>

      <span className="text-sm text-zinc-500">
        Uploaded
      </span>
    </div>

  </div>

</div>

        {/* Description */}
        <div className="mt-10 rounded-3xl border border-white/10 bg-zinc-900/70 p-8 backdrop-blur-md">

          <h2 className="mb-5 text-2xl font-semibold">
            Description
          </h2>

          <p className="leading-8 text-zinc-300">
            {video.description}
          </p>

        </div>

      </div>
    </div>
  );
}