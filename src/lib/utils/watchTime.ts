export function formatWatchHours(hours: number): string {
  const totalSeconds = Math.round(hours * 3600);
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);

  if (h > 0) {
    return `${h}g ${m}p`;
  }
  return `${m} phút`;
}

export function formatWatchDuration(seconds: number): string {
  const total = Math.max(0, Math.floor(seconds));

  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;

  return (
    [
      h > 0 ? `${h}g` : "",
      m > 0 || h > 0 ? `${String(m).padStart(2, "0")}p` : "",
      s > 0 || m > 0 || h > 0 ? `${String(s).padStart(2, "0")}s` : "",
    ]
      .filter(Boolean)
      .join(" ") || "0s"
  );
}

export function getDisplayName(
  name: string | null,
  username: string | null,
): string {
  return name || username || "Người dùng";
}
