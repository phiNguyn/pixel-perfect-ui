import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
export const normalizeEpisode = (input: string | number): string => {
  if (!input) return "";

  let str = String(input).trim();

  // regex tìm "tập" + khoảng trắng + số
  const match = str.match(/tập\s*(\d+)/i);

  if (match) {
    return match[1]; // lấy số phía sau "tập"
  }

  return str; // nếu không có "tập" thì giữ nguyên
};

export const parseEpisodeNumber = (input: string | number): number => {
  const fromNormalize = parseInt(normalizeEpisode(input), 10);
  if (!isNaN(fromNormalize) && fromNormalize > 0) return fromNormalize;
  const match = String(input).match(/\d+/);
  return match ? parseInt(match[0], 10) : 0;
};

export function formatHoursToHMS(
  hours: number,
  options?: { style?: "compact" | "clock"; showZeroHours?: boolean },
): string {
  const { style = "compact", showZeroHours = false } = options ?? {};

  if (!Number.isFinite(hours) || hours <= 0) {
    return style === "clock" ? "00:00:00" : "0s";
  }

  const totalSeconds = Math.round(hours * 3600);
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;

  if (style === "clock") {
    const pad = (n: number) => String(n).padStart(2, "0");
    return h > 0 || showZeroHours
      ? `${pad(h)}:${pad(m)}:${pad(s)}`
      : `${pad(m)}:${pad(s)}`;
  }

  const parts: string[] = [];
  if (h > 0) parts.push(`${h}h`);
  if (m > 0 || h > 0) parts.push(`${m}m`);
  parts.push(`${s}s`);
  return parts.join(" ");
}

export const getPoinMovie = (a: number, b: number): number => Math.max(a, b);
export const stripHtml = (html?: string) => {
  if (!html) return "";

  return html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, "")
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;|&#160;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/\s+/g, " ")
    .trim();
};
