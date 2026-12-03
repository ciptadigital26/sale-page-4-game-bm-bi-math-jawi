/**
 * Analytics: Google Analytics 4 (VITE_GA_ID) & Facebook Pixel (VITE_FB_PIXEL_ID).
 * Kedua-duanya hanya dimuatkan jika ID ditetapkan.
 */
const GA_ID = import.meta.env.VITE_GA_ID;
const FB_ID = import.meta.env.VITE_FB_PIXEL_ID;
let started = false;

export function initAnalytics() {
  if (started || typeof window === 'undefined') return;
  started = true;

  if (GA_ID) {
    const s = document.createElement('script');
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
      window.dataLayer.push(arguments);
    };
    window.gtag('js', new Date());
    window.gtag('config', GA_ID, { send_page_view: false });
  }

  if (FB_ID) {
    /* eslint-disable */
    !(function (f, b, e, v, n, t, s) {
      if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = [];
      t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
    })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    /* eslint-enable */
    window.fbq('init', FB_ID);
  }
}

export function trackPage(path) {
  if (GA_ID && window.gtag) window.gtag('event', 'page_view', { page_path: path });
  if (FB_ID && window.fbq) window.fbq('track', 'PageView');
}

const FB_MAP = { add_to_cart: 'AddToCart', begin_checkout: 'InitiateCheckout', purchase: 'Purchase', view_item: 'ViewContent' };

export function track(event, params = {}) {
  if (GA_ID && window.gtag) window.gtag('event', event, params);
  if (FB_ID && window.fbq && FB_MAP[event]) {
    window.fbq('track', FB_MAP[event], { currency: 'MYR', value: params.value });
  }
}
