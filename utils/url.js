function analyzeURLLocal(url) {
  const reasons = [];
  let score = "Strong"; // default

  const lower = url.toLowerCase();

  // Not HTTPS
  if (!lower.startsWith("https://")) {
    reasons.push("URL is not secure (missing HTTPS).");
    score = "Weak";
  }

  // Suspicious domains
  if (lower.includes("login") && !lower.includes("official")) {
    reasons.push("Looks like a fake login page.");
    score = "Weak";
  }

  if (lower.includes("free") || lower.includes("offer")) {
    reasons.push("Too good to be true — classic bait.");
    if (score !== "Weak") score = "Medium";
  }

  //  Very long or messy URL
  if (url.length > 100) {
    reasons.push("URL is unusually long — could be hiding something.");
    if (score !== "Weak") score = "Medium";
  }

  const fixes = [
    " Only trust links with HTTPS.",
    " Check the domain — make sure its the real deal.",
    " Dont fall for freebie bait, fam.",
    "If in doubt, type the site manually."
  ];

  // Map score to risk level
  let risk;
  if (score === "Weak") risk = "High";
  else if (score === "Medium") risk = "Medium";
  else risk = "Low";

  return { score, risk, reasons, fixes };
}
