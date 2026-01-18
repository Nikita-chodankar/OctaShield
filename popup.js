// --- Tab switching ---
const tabs = document.querySelectorAll(".tabs button");
const sections = document.querySelectorAll(".tab");

tabs.forEach(btn => {
  btn.addEventListener("click", () => {

    tabs.forEach(b => b.classList.remove("active"));
    sections.forEach(s => s.classList.remove("active"));

    btn.classList.add("active");
    document.getElementById(btn.dataset.tab).classList.add("active");
  });
});

// --- Render results ---
function renderResult(el, risk, reasons = [], fixes = []) {
  let vibe;
  if (risk === "High") vibe = " High Risk  Weak sauce password ";
  else if (risk === "Medium") vibe = " Medium Risk  Needs more variety.";
  else vibe = " Low Risk  Chill, you are safe.";

  el.innerHTML = `
    <div class="result-card">
      <h3 class="risk-title">${vibe}</h3>
      <div class="evidence-block">
        <h4>Evidence</h4>
        <ul>${reasons.map(r => `<li>${r}</li>`).join("")}</ul>
      </div>
      <div class="fixes-block">
        <h4>Suggestions</h4>
        <ul>${fixes.map(f => `<li>${f}</li>`).join("")}</ul>
      </div>
    </div>
  `;
}

// --- Email check ---
document.getElementById("checkEmail").addEventListener("click", () => {
  const text = document.getElementById("emailInput").value.trim();
  const resultEl = document.getElementById("emailResult");
  if (!text) {
    resultEl.innerHTML = "Please paste email content.";
    return;
  }
  const res = analyzeEmailLocal(text); 
  renderResult(resultEl, res.risk, res.reasons, res.fixes);
});

// --- Password check ---
document.getElementById("checkPassword").addEventListener("click", () => {
  const pwd = document.getElementById("passwordInput").value;
  const resultEl = document.getElementById("passwordResult");
  if (!pwd) {
    resultEl.innerHTML = "Please enter a password.";
    return;
  }
  const res = analyzePasswordLocal(pwd); 
  renderResult(resultEl, res.risk, res.reasons, res.fixes);
});

// --- URL check ---
document.getElementById("checkURL").addEventListener("click", () => {
  const url = document.getElementById("urlInput").value.trim();
  const resultEl = document.getElementById("urlResult");
  if (!url) {
    resultEl.innerHTML = "Please paste a URL.";
    return;
  }
  const res = analyzeURLLocal(url); 
  renderResult(resultEl, res.risk, res.reasons, res.fixes);
});

// --- Copy fixes feature ---
function copyFixes(fixes) {
  const text = fixes.join("\n");
  navigator.clipboard.writeText(text).then(() => alert("Fixes copied!"));
}

document.getElementById("copyEmailFixes").addEventListener("click", () => {
  const text = document.getElementById("emailInput").value.trim();
  const res = analyzeEmailLocal(text);
  copyFixes(res.fixes);
});

document.getElementById("copyPasswordFixes").addEventListener("click", () => {
  const pwd = document.getElementById("passwordInput").value;
  const res = analyzePasswordLocal(pwd);
  copyFixes(res.fixes);
});

document.getElementById("copyURLFixes").addEventListener("click", () => {
  const url = document.getElementById("urlInput").value.trim();
  const res = analyzeURLLocal(url);
  copyFixes(res.fixes);
});
