export type TargetOS = "windows" | "linux";

export function detectTargetOS(): TargetOS {
  if (typeof navigator === "undefined") return "windows";
  const ua = navigator.userAgent;
  if (/Linux/i.test(ua) && !/Android/i.test(ua)) return "linux";
  return "windows";
}
