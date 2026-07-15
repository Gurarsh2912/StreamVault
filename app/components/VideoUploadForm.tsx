"use client";

import { useState } from "react";
import FileUpload from "./FileUpload";

export default function VideoUploadForm() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [controls, setControls] = useState(true);

  const [videoUrl, setVideoUrl] = useState("");
  const [thumbnailUrl, setThumbnailUrl] = useState("");

  const [uploadProgress, setUploadProgress] = useState(0);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (!videoUrl) {
      alert("Please upload a video first.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/video", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
          description,
          videoUrl,
          thumbnailUrl,
          controls,
        }),
      });

      if (!res.ok) {
        throw new Error(await res.text());
      }

      alert("Video uploaded successfully!");

      setTitle("");
      setDescription("");
      setVideoUrl("");
      setThumbnailUrl("");
      setUploadProgress(0);
      setControls(true);
    } catch (error) {
      console.error(error);
      alert("Failed to upload video.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-950 via-black to-zinc-950 py-16 px-6">

      {/* Hero */}
      <div className="mx-auto mb-12 max-w-3xl text-center">

        <span className="rounded-full border border-violet-500/40 bg-violet-500/10 px-4 py-2 text-sm text-violet-300">
          🎥 StreamVault Creator Studio
        </span>

        <h1 className="mt-6 text-5xl font-extrabold tracking-tight text-white">
          Upload Your Video
        </h1>

        <p className="mx-auto mt-4 max-w-2xl text-lg text-zinc-400">
          Share your creativity with the world.
          Fast uploads, secure storage and HD streaming
          powered by ImageKit.
        </p>

      </div>

      {/* Upload Form */}
      <form
        onSubmit={handleSubmit}
        className="mx-auto max-w-3xl rounded-3xl border border-white/10 bg-zinc-900/70 p-10 shadow-2xl backdrop-blur-xl space-y-8"
      >

        {/* Upload Box */}
        <div>

          <label className="mb-3 block text-lg font-semibold text-white">
            Upload Video
          </label>

          <div className="rounded-3xl border-2 border-dashed border-violet-500/40 bg-zinc-950/50 p-10 text-center transition-all hover:border-violet-400 hover:bg-zinc-900">

            <div className="mb-4 text-6xl">
              ☁️
            </div>

            <h3 className="text-xl font-semibold text-white">
              Drag & Drop your video
            </h3>

            <p className="mt-2 text-zinc-400">
              or click below to browse
            </p>

            <div className="mt-8 flex justify-center">
              <FileUpload
                fileType="video"
                onProgress={(progress) =>
                  setUploadProgress(progress)
                }
                onSuccess={(res) => {
                  setVideoUrl(res.url);
                  setThumbnailUrl(res.thumbnailUrl || "");
                }}
              />
            </div>

            <p className="mt-4 text-sm text-zinc-500">
              MP4 • MOV • WEBM • Max 100 MB
            </p>

          </div>

        </div>

        {/* Progress */}

        {uploadProgress > 0 && (

          <div className="space-y-2">

            <div className="flex justify-between text-sm text-zinc-300">

              <span>
                Uploading...
              </span>

              <span>
                {uploadProgress}%
              </span>

            </div>

            <progress
              className="progress progress-primary w-full"
              value={uploadProgress}
              max={100}
            />

          </div>

        )}

        {/* Title */}

        <div>

          <label className="mb-2 block font-semibold text-white">
            Title
          </label>

          <input
            type="text"
            placeholder="Enter video title"
            value={title}
            onChange={(e) =>
              setTitle(e.target.value)
            }
            required
            className="input input-bordered h-14 w-full rounded-xl bg-zinc-950 border-white/10"
          />

        </div>

        {/* Description */}

        <div>

          <label className="mb-2 block font-semibold text-white">
            Description
          </label>

          <textarea
            rows={5}
            placeholder="Tell viewers about your video..."
            value={description}
            onChange={(e) =>
              setDescription(e.target.value)
            }
            className="textarea textarea-bordered min-h-40 w-full rounded-xl bg-zinc-950 border-white/10"
          />

        </div>

        {/* Controls */}

        <div className="rounded-2xl border border-white/10 bg-zinc-950/60 p-5">

          <label className="flex cursor-pointer items-center justify-between">

            <div>

              <h3 className="font-semibold text-white">
                Video Controls
              </h3>

              <p className="text-sm text-zinc-400">
                Allow viewers to pause, seek and adjust volume.
              </p>

            </div>

            <input
              type="checkbox"
              checked={controls}
              onChange={() =>
                setControls(!controls)
              }
              className="toggle toggle-primary"
            />

          </label>

        </div>

        {/* Button */}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-xl bg-violet-600 py-4 text-lg font-semibold text-white transition-all hover:bg-violet-700 hover:shadow-lg hover:shadow-violet-500/30 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading
            ? "Uploading..."
            : "Upload Video"}
        </button>

      </form>

    </div>
  );
}