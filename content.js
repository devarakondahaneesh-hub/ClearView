// Auto-skip video ads and hide ad containers on YouTube
const clearYouTubeAds = () => {
  // Check if ClearView protection is enabled
  chrome.storage.local.get(["enabled"], (data) => {
    if (data.enabled === false) return;

    const player = document.querySelector(".html5-video-player");
    const video = document.querySelector("video");

    // 1. If a video ad is playing, mute and fast-forward to the end
    if (player && player.classList.contains("ad-showing") && video) {
      video.muted = true;
      if (isFinite(video.duration) && video.duration > 0) {
        video.currentTime = video.duration;
      }
      // Click any Skip button if present
      const skipBtn = document.querySelector(
        ".ytp-ad-skip-button, .ytp-ad-skip-button-modern, .ytp-skip-ad-button"
      );
      if (skipBtn) skipBtn.click();
    }

    // 2. Remove banner, sidebar, and feed ad slots
    const adSelectors = [
      "ytd-ad-slot-renderer",
      "ytd-banner-promo-renderer",
      "ytd-player-legacy-desktop-watch-ads-renderer",
      "#masthead-ad",
      ".ytp-ad-overlay-container"
    ];
    adSelectors.forEach((selector) => {
      document.querySelectorAll(selector).forEach((el) => el.remove());
    });
  });
};

// Watch for DOM changes on YouTube (Single Page App navigation)
const observer = new MutationObserver(clearYouTubeAds);
observer.observe(document.body, { childList: true, subtree: true });
setInterval(clearYouTubeAds, 500);