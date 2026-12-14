export type TargetOS = "windows" | "linux";

interface UserAgentData {
  platform?: string;
  architecture?: string;
}

export function detectAvailableInstaller(): TargetOS | null {
  if (typeof navigator === "undefined") return null;
  const userAgentData = (navigator as Navigator & { userAgentData?: UserAgentData }).userAgentData;
  const system = `${navigator.userAgent} ${navigator.platform} ${userAgentData?.platform ?? ""} ${userAgentData?.architecture ?? ""}`;
  const isX64 = /x86_64|x86-64|x64|amd64|win64|wow64/i.test(system);
  if (!isX64) return null;
  if (/windows|win32|win64/i.test(system)) return "windows";
  if (/linux/i.test(system) && !/android/i.test(system)) return "linux";
  return null;
}

export function detectTargetOS(): TargetOS {
  if (typeof navigator === "undefined") return "windows";
  const ua = navigator.userAgent;
  if (/Linux/i.test(ua) && !/Android/i.test(ua)) return "linux";
  return "windows";
}
