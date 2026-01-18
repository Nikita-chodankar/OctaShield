chrome.runtime.onInstalled.addListener(() => {
  console.log("OctoShield installed.");
});

chrome.storage.local.get(["settings"], (data) => {
  if (!data.settings) {
    chrome.storage.local.set({ settings: { aiEnabled: true } });
  }
});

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
