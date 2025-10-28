export default function formatDuration(seconds?: number | null): string {
  if (!seconds || seconds < 0) return "None";

  const days = Math.floor(seconds / 8 / 60 / 60); // Assuming 8-hour workdays
  const hours = Math.floor((seconds % (8 * 60 * 60)) / 60 / 60);
  const minutes = Math.floor((seconds % (60 * 60)) / 60);
  const remainingSeconds = seconds % 60;

  const parts = [];

  if (days > 0) parts.push(`${days}d`);
  if (hours > 0) parts.push(`${hours}h`);
  if (minutes > 0) parts.push(`${minutes}m`);
  if (remainingSeconds > 0) parts.push(`${remainingSeconds}s`);

  return parts.join(" ");
}
