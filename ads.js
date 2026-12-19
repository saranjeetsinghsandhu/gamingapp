// === Ad Engine ===

// --- Lazy-load Ad Slots ---
function lazyLoadAds() {
  const slots = document.querySelectorAll('.ad-slot');
  const ioSupported = 'IntersectionObserver' in window;
  function loadAd(slot) {
    if (slot.dataset.loaded) return;
    slot.dataset.loaded = 'true';
    try {
      // TODO: Insert vendor tag here based on slot.dataset.adSlot
      // Example: slot.innerHTML = '...';
    } catch (e) {
      // Fail gracefully
      // Optionally log error
    }
  }
  if (ioSupported) {
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          loadAd(entry.target);
          obs.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px', threshold: 0 });
    slots.forEach(slot => io.observe(slot));
  } else {
    // Fallback: load all ads immediately
    slots.forEach(loadAd);
  }
}

document.addEventListener('DOMContentLoaded', lazyLoadAds);

// --- VAST ad playback ---
document.addEventListener('DOMContentLoaded', function() {
  const readMore = document.getElementById('read-more');
  const videoAd = document.getElementById('video-ad');
  const videoElement = document.getElementById('ad-video');
  const adContainer = document.getElementById('ad-container');
  const vastTagUrl = 'https://surefootedpause.com/dZm.FrzsdeGRN/vXZiGMUD/XeAmk9AuoZ/UilFkYPKTjcI3JNFT/IqxxMND/UZtvN-zAc/1UMPj/E/wAOCQA';
  let adRequested = false;

  if (!readMore || !videoAd || !videoElement || !adContainer) return;

  readMore.addEventListener('click', function() {
    if (adRequested || !window.google || !window.google.ima) return;
    adRequested = true;
    videoAd.hidden = false;

    const adDisplayContainer = new google.ima.AdDisplayContainer(adContainer, videoElement);
    adDisplayContainer.initialize();

    const adsLoader = new google.ima.AdsLoader(adDisplayContainer);
    adsLoader.addEventListener(google.ima.AdsManagerLoadedEvent.Type.ADS_MANAGER_LOADED, function(event) {
      const adsManager = event.getAdsManager(videoElement);
      adsManager.addEventListener(google.ima.AdErrorEvent.Type.AD_ERROR, function() {
        videoAd.hidden = true;
        adsManager.destroy();
      });
      try {
        adsManager.init(adContainer.clientWidth, adContainer.clientHeight, google.ima.ViewMode.NORMAL);
        adsManager.start();
      } catch (error) {
        videoAd.hidden = true;
        adsManager.destroy();
      }
    }, false);
    adsLoader.addEventListener(google.ima.AdErrorEvent.Type.AD_ERROR, function() {
      videoAd.hidden = true;
    }, false);

    const adsRequest = new google.ima.AdsRequest();
    adsRequest.adTagUrl = vastTagUrl;
    adsRequest.linearAdSlotWidth = adContainer.clientWidth;
    adsRequest.linearAdSlotHeight = adContainer.clientHeight;
    adsLoader.requestAds(adsRequest);
  });
});
