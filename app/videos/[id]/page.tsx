import VideoComponent from "@/app/components/VideoComponent";
import { connectToDatabase } from "@/lib/db";
import Video from "@/models/Video";


export default async function VideosPage() {
  await connectToDatabase();

  const videos = await Video.find().sort({ createdAt: -1 });

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">
        All Videos
      </h1>

      {videos.length === 0 ? (
        <p>No videos uploaded yet.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {videos.map((video) => (
            <VideoComponent
              key={video._id.toString()}
              video={JSON.parse(JSON.stringify(video))}
            />
          ))}
        </div>
      )}
    </div>
  );
}