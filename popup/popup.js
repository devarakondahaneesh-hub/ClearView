const toggle = document.getElementById("toggle-blocker");
const statusText = document.getElementById("status-text");
const blockedCountEl = document.getElementById("blocked-count");

// Load saved ON/OFF state and blocked count when popup opens
chrome.storage.local.get(["enabled", "blockedCount"], (data) => {
  const isEnabled = data.enabled !== false;
  toggle.checked = isEnabled;
  updateUI(isEnabled);

  // Show the actual count
  blockedCountEl.textContent = data.blockedCount || 0;
});

// Listen for toggle clicks
toggle.addEventListener("change", () => {
  const isEnabled = toggle.checked;
  chrome.storage.local.set({ enabled: isEnabled });

  chrome.declarativeNetRequest.updateEnabledRulesets({
    enableRulesetIds: isEnabled ? ["ruleset_1"] : [],
    disableRulesetIds: isEnabled ? [] : ["ruleset_1"]
  });

  updateUI(isEnabled);
});

function updateUI(isEnabled) {
  statusText.innerHTML = isEnabled
    ? 'Protection is <strong>ON</strong>'
    : 'Protection is <strong>OFF</strong>';
}