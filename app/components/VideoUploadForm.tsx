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

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!videoUrl) {
      alert("Please upload a video first.");
      return;
    }

    setLoading(true);

    console.log("Video URL:", videoUrl);
  console.log("Thumbnail URL:", thumbnailUrl);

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
    <form
      onSubmit={handleSubmit}
      className="max-w-xl mx-auto bg-base-100 p-6 rounded-xl shadow-lg space-y-5"
    >
      <h2 className="text-2xl font-bold">Upload Video</h2>

      <div>
        <label className="label">
          <span className="label-text">Title</span>
        </label>

        <input
          type="text"
          className="input input-bordered w-full"
          placeholder="Enter video title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </div>

      <div>
        <label className="label">
          <span className="label-text">Description</span>
        </label>

        <textarea
          className="textarea textarea-bordered w-full"
          rows={4}
          placeholder="Enter description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>

      <div>
        <label className="label">
          <span className="label-text">Upload Video</span>
        </label>

        <FileUpload
          fileType="video"
          onProgress={(progress) => setUploadProgress(progress)}
          onSuccess={(res) => {
            setVideoUrl(res.url);
            setThumbnailUrl(res.thumbnailUrl || "");
          }}
        />

        {uploadProgress > 0 && (
          <progress
            className="progress progress-primary w-full mt-3"
            value={uploadProgress}
            max={100}
          />
        )}
      </div>

      <div className="form-control">
        <label className="label cursor-pointer justify-start gap-3">
          <input
            type="checkbox"
            className="toggle toggle-primary"
            checked={controls}
            onChange={() => setControls(!controls)}
          />

          <span className="label-text">Show video controls</span>
        </label>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="btn btn-primary w-full"
      >
        {loading ? "Uploading..." : "Upload Video"}
      </button>
    </form>
  );
}