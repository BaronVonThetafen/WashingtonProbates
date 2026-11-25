/* First-party site event definitions; never include intake or booking payloads. */
(function () {
  'use strict';
  var measurementId = 'G-1F2EVQRYPB';
  function track(name, params) {
    if (typeof window.gtag !== 'function') return;
    window.gtag('event', name, Object.assign({send_to: measurementId}, params || {}));
  }
  window.qalTrack = track;
  document.addEventListener('click', function (event) {
    var a = event.target.closest && event.target.closest('a[href]');
    if (!a) return;
    var href = a.getAttribute('href');
    if (/^tel:/i.test(href)) { track('phone_click'); return; }
    if (/^mailto:/i.test(href)) { track('email_click'); return; }
    var url;
    try { url = new URL(href, location.href); } catch(e) { return; }
    var current = location.hostname.replace(/^www\./i, '').toLowerCase();
    var dest = url.hostname.replace(/^www\./i, '').toLowerCase();
    if (current !== dest && ['queenannelaw.com', 'washingtonprobates.com'].indexOf(dest) !== -1) {
      track('firm_site_click', {destination_site: dest});
    }
    if (dest === 'calendly.com') { track('calendly_open'); }
    if (current === dest && (url.hash === '#consultation' || /^\/probate-consultation(?:\.html)?\/?$/.test(url.pathname))) {
      track('consultation_click');
    }
  });
})();
