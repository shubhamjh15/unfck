// HEIC decoder sandbox. Runs heic2any (libheif) in a page whose own CSP allows the decoder;
// the rest of the site keeps the strict policy. Only accepts messages from its parent (same origin)
// and only ever answers that parent. Nothing leaves the device.
(function () {
  if (window.parent === window) return;
  addEventListener("message", async function (e) {
    if (e.source !== window.parent || e.origin !== location.origin) return;
    var d = e.data || {};
    if (d.type !== "heic-decode") return;
    try {
      var out = await heic2any({ blob: new Blob([d.buf], { type: "image/heic" }), toType: "image/png" });
      var blob = Array.isArray(out) ? out[0] : out;
      window.parent.postMessage({ type: "heic-result", id: d.id, blob: blob }, location.origin);
    } catch (err) {
      window.parent.postMessage({ type: "heic-result", id: d.id, error: (err && err.message) || "unsupported variant" }, location.origin);
    }
  });
  window.parent.postMessage({ type: "heic-ready" }, location.origin);
})();
