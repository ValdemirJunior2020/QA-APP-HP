const ADMIN_EMAIL = "qa@hotelplanner.com";
const ADMIN_PASSWORD = "hotelplanner2026#";

const allowedDomains = [
  "teleperformance.com",
  "concentrix.com",
  "wns.com",
  "buwelo.com",
];

export function isApprovedEmail(email: string) {
  const lower = email.trim().toLowerCase();
  if (lower === ADMIN_EMAIL) return true;
  if (allowedDomains.some((domain) => lower.endsWith(`@${domain}`))) return true;
  if (lower.includes(".ghana.") || lower.endsWith(".gh")) return true;
  return false;
}

export function validateAppLogin(email: string, password: string) {
  return email.trim().toLowerCase() === ADMIN_EMAIL && password === ADMIN_PASSWORD;
}

export function inferCallCenter(email: string) {
  const lower = email.toLowerCase();
  if (lower.includes("teleperformance")) return "Teleperformance";
  if (lower.includes("concentrix")) return "Concentrix";
  if (lower.includes("wns")) return "WNS";
  if (lower.includes("buwelo")) return "Buwelo";
  if (lower.includes("ghana") || lower.endsWith(".gh")) return "Ghana";
  if (lower === ADMIN_EMAIL) return "HotelPlanner QA";
  return "HotelPlanner";
}
