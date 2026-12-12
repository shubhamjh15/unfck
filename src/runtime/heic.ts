/**
 * HEIC decoding through /vendor/heic/frame.html: a same-origin helper page whose own CSP allows
 * libheif's runtime-generated code, so every real page keeps the strict policy. The file's bytes
 * go to the helper by postMessage and a PNG comes back; nothing leaves the device.
 */
let frame: Promise<HTMLIFrameElement> | null = null;
let seq = 0;

function helper(): Promise<HTMLIFrameElement> {
  if (frame) return frame;
  frame = new Promise((resolve, reject) => {
    const f = document.createElement("iframe");
    f.src = "/vendor/heic/frame"; // Cloudflare serves frame.html here without the redirect
    f.title = "HEIC decoder";
    f.setAttribute("aria-hidden", "true");
    f.tabIndex = -1;
    f.style.cssText = "position:fixed;width:1px;height:1px;opacity:0;pointer-events:none;border:0;left:-10px;top:-10px";
    const t = setTimeout(() => {
      frame = null;
      reject(new Error("the HEIC decoder didn't load"));
    }, 20000);
    const onMsg = (e: MessageEvent) => {
      if (e.source !== f.contentWindow || e.origin !== location.origin || e.data?.type !== "heic-ready") return;
      clearTimeout(t);
      removeEventListener("message", onMsg);
      resolve(f);
    };
    addEventListener("message", onMsg);
    document.body.appendChild(f);
  });
  return frame;
}

export async function decodeHeic(file: Blob, timeoutMs = 60000): Promise<Blob> {
  const f = await helper();
  const id = ++seq;
  const buf = await file.arrayBuffer();
  return new Promise((resolve, reject) => {
    const t = setTimeout(() => {
      removeEventListener("message", onMsg);
      reject(new Error("decoding took too long"));
    }, timeoutMs);
    const onMsg = (e: MessageEvent) => {
      if (e.source !== f.contentWindow || e.origin !== location.origin || e.data?.type !== "heic-result" || e.data.id !== id) return;
      clearTimeout(t);
      removeEventListener("message", onMsg);
      if (e.data.error) reject(new Error(e.data.error));
      else resolve(e.data.blob as Blob);
    };
    addEventListener("message", onMsg);
    f.contentWindow!.postMessage({ type: "heic-decode", id, buf }, location.origin, [buf]);
  });
}
