function analyzePasswordLocal(pwd) {
  const reasons = [];
  let score = "Strong"; // default

  if (pwd.length < 8) {
    reasons.push("Bruh, thats way too short.");
    score = "Weak";
  }

  if (/123|password|qwerty/i.test(pwd)) {
    reasons.push("Classic weak sauce — hackers try this first.");
    score = "Weak";
  }

  if (/([a-zA-Z0-9])\1{2,}/.test(pwd)) {
    reasons.push("Too many repeats, fam.");
    score = "Weak";
  }

  if (!/[A-Z]/.test(pwd) || !/[a-z]/.test(pwd) || !/[0-9]/.test(pwd) || !/[^A-Za-z0-9]/.test(pwd)) {
    reasons.push("Needs more variety — mix caps, numbers & symbols.");
    if (score !== "Weak") score = "Medium";
  }

  const fixes = [
    " Make it thicc  at least 12+ characters.",
    " Flex with uppercase, lowercase, numbers, AND symbols.",
    " Dont use basic words — hackers eat those for breakfast.",
    " Keep it unique, not recycled across accounts."
  ];

  // Map score to risk level
  let risk;
  if (score === "Weak") risk = "High";
  else if (score === "Medium") risk = "Medium";
  else risk = "Low";

  return { score, risk, reasons, fixes };
}
