// Aman Majlis public API: client-side safety/circle rules only.
// Private messages and customer data stay on the device; server re-checks.
export const FRIEND_LIMIT = 500;
export function canMessage({ sameCity = false, mutualRequest = false, friendCount = 0 } = {}) {
  if (!Number.isSafeInteger(friendCount) || friendCount < 0) return { allowed: false, reason: "friend_count_invalid" };
if (sameCity === true) return { allowed: true, reason: "city_circle" };
  if (mutualRequest !== true) return { allowed: false, reason: "mutual_request_required" };
  if (!Number.isSafeInteger(friendCount) || friendCount < 0) return { allowed: false, reason: "friend_count_invalid" };
  if (friendCount >= FRIEND_LIMIT) return { allowed: false, reason: "friend_limit_500" };
  return { allowed: true, reason: "friend" };
}
const OFFER = [/\bjob offer\b/i,/\bvisa (fee|agent|guaranteed)\b/i,/\bsend (money|payment|fee)\b/i,/\bwork permit for sale\b/i];
const HOLD = [/https?:\/\//i,/\b\+?\d[\d\s-]{7,}\d\b/,/\b(aed|usd|pkr|rs\.?|\$)\s?\d/i,/whatsapp/i];
export function amanCheck(text) {
  if (typeof text !== "string") return { verdict: "reject", reason: "invalid_text" };
  if (text.length > 2000) return { verdict: "reject", reason: "too_long" };
  const s = text.normalize("NFKC").replace(/[\u200B-\u200F\u202A-\u202E\u2060-\u206F\uFEFF]/g,"").trim();
  if (!s) return { verdict: "reject", reason: "empty" };
  if (s.length > 2000) return { verdict: "reject", reason: "too_long" };
  if (OFFER.some((r) => r.test(s))) return { verdict: "reject", reason: "offer_banned" };
  if (HOLD.some((r) => r.test(s))) return { verdict: "hold", reason: "aman_pause_review" };
  return { verdict: "allow", reason: "personal" };
}
export function adSlot(postIndex, { labelled = false } = {}) {
  // One clearly labelled ad after every 10 posts, never more.
  return labelled === true && Number.isSafeInteger(postIndex) && postIndex > 0 && postIndex % 10 === 0;
}
