// === Ad & Popunder Engine ===
// Session Cap Config
const adConfig = {
  maxPopsPerSession: 2, // Max popunders per session
  staggerDelay: 400,    // ms between popunders
};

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

// --- Popunder Rotation Engine ---
const popunderTriggers = [
  function pop1() {
    try {
      // TODO: Insert popunder vendor call 1
    } catch (e) {}
  },
  function pop2() {
    try {
      // TODO: Insert popunder vendor call 2
    } catch (e) {}
  },
];

function shouldTriggerPopunder(e) {
  // Exclude clicks on links in article and CTA button
  const article = document.querySelector('article');
  const ctaBtn = document.getElementById('cta-btn');
  if (!article) return true;
  if (article.contains(e.target)) {
    if (e.target.closest('a, button.cta-btn')) return false;
  }
  return true;
}

function triggerPopunders() {
  if (sessionStorage.getItem('popunderFired')) return;
  let count = 0;
  function next() {
    if (count >= adConfig.maxPopsPerSession) return;
    if (popunderTriggers[count]) popunderTriggers[count]();
    count++;
    if (count < adConfig.maxPopsPerSession) {
      setTimeout(next, adConfig.staggerDelay);
    }
  }
  next();
  sessionStorage.setItem('popunderFired', '1');
}

document.addEventListener('click', function(e) {
  if (!shouldTriggerPopunder(e)) return;
  triggerPopunders();
}, true); // Capture phase

// --- CTA Button Full-Page Redirect ---
function ctaRedirect() {
  try {
    // TODO: Insert full-page redirect vendor call here
    window.location.href = 'TODO:DESTINATION_URL';
  } catch (e) {}
}

document.addEventListener('DOMContentLoaded', function() {
  const ctaBtn = document.getElementById('cta-btn');
  if (ctaBtn) {
    ctaBtn.addEventListener('click', function(e) {
      e.preventDefault();
      ctaRedirect();
    });
  }
});
