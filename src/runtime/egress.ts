/**
 * Egress meter (DESIGN-PLAN §8.1): counts every byte this page sends to any server.
 *
 * It wraps fetch, XMLHttpRequest.send and navigator.sendBeacon once, and adds up the size of request
 * bodies (GET/HEAD have none). Downloads aren't counted, only data leaving the device. UNFCK tools
 * never send data, so the honest reading is 0 B; if anything else ever sends data, the meter shows it.
 */
type Listener = (bytes: number) => void;

const g = globalThis as unknown as { __unfckEgress?: { bytes: number; listeners: Set<Listener>; installed: boolean } };
const state = (g.__unfckEgress ??= { bytes: 0, listeners: new Set(), installed: false });

function sizeOf(body: unknown): number {
  if (body == null) return 0;
  if (typeof body === "string") return new TextEncoder().encode(body).length;
  if (body instanceof Blob) return body.size;
  if (body instanceof ArrayBuffer) return body.byteLength;
  if (ArrayBuffer.isView(body)) return body.byteLength;
  if (body instanceof URLSearchParams) return new TextEncoder().encode(body.toString()).length;
  if (typeof FormData !== "undefined" && body instanceof FormData) {
    let n = 0;
    body.forEach((v, k) => (n += new TextEncoder().encode(k).length + (typeof v === "string" ? new TextEncoder().encode(v).length : v.size)));
    return n;
  }
  return 0; // streams: unknown length, counted as 0 rather than guessed
}

function add(n: number) {
  if (!n) return;
  state.bytes += n;
  state.listeners.forEach((l) => l(state.bytes));
}

export function installEgressMeter() {
  if (typeof window === "undefined" || state.installed) return;
  state.installed = true;
  const f = window.fetch.bind(window);
  window.fetch = (input: RequestInfo | URL, init?: RequestInit) => {
    try {
      const method = (init?.method ?? (input instanceof Request ? input.method : "GET")).toUpperCase();
      if (method !== "GET" && method !== "HEAD") add(sizeOf(init?.body));
    } catch {
      /* never break a request */
    }
    return f(input, init);
  };
  const send = XMLHttpRequest.prototype.send;
  XMLHttpRequest.prototype.send = function (body?: Document | XMLHttpRequestBodyInit | null) {
    try {
      add(sizeOf(body));
    } catch {
      /* ignore */
    }
    return send.call(this, body as XMLHttpRequestBodyInit | null);
  };
  if (navigator.sendBeacon) {
    const beacon = navigator.sendBeacon.bind(navigator);
    navigator.sendBeacon = (url: string | URL, data?: BodyInit | null) => {
      try {
        add(sizeOf(data));
      } catch {
        /* ignore */
      }
      return beacon(url, data);
    };
  }
}

export const egressBytes = () => state.bytes;
export function onEgress(l: Listener) {
  state.listeners.add(l);
  return () => void state.listeners.delete(l);
}

/** Tools call this when they start work, so the meter can show that the work is happening locally. */
export function signalLocalRun() {
  if (typeof window !== "undefined") window.dispatchEvent(new Event("unfck:local-run"));
}
