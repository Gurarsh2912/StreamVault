export function formatViews(views: number) {
  if (views >= 1000000)
    return (views / 1000000).toFixed(1) + "M";

  if (views >= 1000)
    return (views / 1000).toFixed(1) + "K";

  return views.toString();
}

export function formatDuration(seconds: number) {
  const mins = Math.floor(seconds / 60);

  const secs = seconds % 60;

  return `${mins}:${secs.toString().padStart(2, "0")}`;
}