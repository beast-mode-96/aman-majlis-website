// Aman Majlis public API: client-side safety/circle rules only.
// Private messages and customer data stay on the device; server re-checks.
export const FRIEND_LIMIT = 500;
export function canMessage({ sameCity = false, mutualRequest = false, friendCount = 0 } = {}) {
  if (sameCity) return { allowed: true, reason: "city_circle" };
  if (!mutualRequest) return { allowed: false, reason: "mutual_request_required" };
  if (friendCount >= FRIEND_LIMIT) return { allowed: false, reason: "friend_limit_500" };
  return { allowed: true, reason: "friend" };
}
const OFFER = [/\bjob offer\b/i,/\bvisa (fee|agent|guaranteed)\b/i,/\bsend (money|payment|fee)\b/i,/\bwork permit for sale\b/i];
const HOLD = [/https?:\/\//i,/\b\+?\d[\d\s-]{7,}\d\b/,/\b(aed|usd|pkr|rs\.?|\$)\s?\d/i,/whatsapp/i];
export function amanCheck(text) {
  const s = String(text ?? "").trim();
  if (!s) return { verdict: "reject", reason: "empty" };
  if (s.length > 2000) return { verdict: "reject", reason: "too_long" };
  if (OFFER.some((r) => r.test(s))) return { verdict: "reject", reason: "offer_banned" };
  if (HOLD.some((r) => r.test(s))) return { verdict: "hold", reason: "aman_pause_review" };
  return { verdict: "allow", reason: "personal" };
}
export function adSlot(postIndex, { labelled = false } = {}) {
  // One clearly labelled ad after every 10 posts, never more.
  return labelled && Number.isInteger(postIndex) && postIndex > 0 && postIndex % 10 === 0;
}
