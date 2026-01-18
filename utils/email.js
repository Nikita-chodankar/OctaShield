function analyzeEmailLocal(text) {
  const reasons = [];
  let score = "Strong"; // default

  const lower = text.toLowerCase();

  //  Urgency keywords
  if (lower.includes("urgent") || lower.includes("immediately")) {
    reasons.push("Uses urgency tricks — classic phishing vibe.");
    score = "Weak";
  }

  //  Verification / suspension threats
  if (lower.includes("verify") || lower.includes("account suspended")) {
    reasons.push("Tries to scare you with account suspension or asks for verification.");
    score = "Weak";
  }

  //  Unsafe links
  if (lower.includes("click here") && !text.includes("https://")) {
    reasons.push("Sketchy link without HTTPS — not secure.");
    score = "Weak";
  }

  //  Invalid email format check
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (text.includes("@") && !emailRegex.test(text)) {
    reasons.push("Suspicious or invalid email address format.");
    if (score !== "Weak") score = "Medium";
  }

  const fixes = [
    " Doublecheck the senders domain — dont get catfished.",
    " If a link looks sus, dont click it fam.",
    " Hit up official support, not random emails sliding into your inbox."
  ];

  // Map score to risk level
  let risk;
  if (score === "Weak") risk = "High";
  else if (score === "Medium") risk = "Medium";
  else risk = "Low";

  return { score, risk, reasons, fixes };
}
