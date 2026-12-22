import { ToolError, type EngineModule, type ToolInput } from "@/registry/types";

const T = (i: ToolInput) => i.text ?? "";
const enc = new TextEncoder();
const decStrict = new TextDecoder("utf-8", { fatal: true });

export function bytesToB64(b: Uint8Array) {
  let s = "";
  for (let i = 0; i < b.length; i += 0x8000) s += String.fromCharCode(...b.subarray(i, i + 0x8000));
  return btoa(s);
}
export function b64ToBytes(s: string) {
  let t = s.replace(/\s+/g, "").replace(/-/g, "+").replace(/_/g, "/");
  if (/^data:[^,]*;base64,/.test(t)) t = t.slice(t.indexOf(",") + 1);
  if (!/^[A-Za-z0-9+/]*={0,2}$/.test(t)) throw new ToolError("That isn't valid Base64: it contains characters outside A\u2013Z, a\u2013z, 0\u20139, + / (or - _ for URL-safe).");
  while (t.length % 4) t += "=";
  let bin: string;
  try {
    bin = atob(t);
  } catch {
    throw new ToolError("That isn't valid Base64: the length or padding is wrong.");
  }
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}
const utf8 = (b: Uint8Array, what = "decoded bytes") => {
  try {
    return decStrict.decode(b);
  } catch {
    throw new ToolError(`The ${what} aren't valid UTF-8 text. If this is a file (an image, a PDF), use \u201cBase64 to File\u201d instead.`);
  }
};
export const toHex = (b: Uint8Array, sep = "") => Array.from(b, (x) => x.toString(16).padStart(2, "0")).join(sep);
export function hexToBytes(s: string) {
  const t = s.replace(/0x/gi, "").replace(/[\s:,-]/g, "");
  if (!/^[0-9a-fA-F]*$/.test(t)) throw new ToolError("Hex can only contain 0\u20139 and A\u2013F (spaces, colons and 0x prefixes are ignored).");
  if (t.length % 2) throw new ToolError("Hex needs an even number of digits: each byte is two characters.");
  const out = new Uint8Array(t.length / 2);
  for (let i = 0; i < out.length; i++) out[i] = parseInt(t.slice(i * 2, i * 2 + 2), 16);
  return out;
}

/* base32 (RFC 4648) */
const B32 = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
function base32Encode(b: Uint8Array) {
  let bits = 0, val = 0, out = "";
  for (const x of b) {
    val = (val << 8) | x;
    bits += 8;
    while (bits >= 5) {
      out += B32[(val >>> (bits - 5)) & 31];
      bits -= 5;
    }
  }
  if (bits > 0) out += B32[(val << (5 - bits)) & 31];
  while (out.length % 8) out += "=";
  return out;
}
export function base32Decode(s: string) {
  const t = s.toUpperCase().replace(/=+$/, "").replace(/\s/g, "");
  let bits = 0, val = 0;
  const out: number[] = [];
  for (const c of t) {
    const i = B32.indexOf(c);
    if (i < 0) throw new ToolError(`\u201c${c}\u201d isn't a Base32 character (A\u2013Z and 2\u20137).`);
    val = (val << 5) | i;
    bits += 5;
    if (bits >= 8) {
      out.push((val >>> (bits - 8)) & 255);
      bits -= 8;
    }
  }
  return new Uint8Array(out);
}
/* base58 (Bitcoin alphabet) */
const B58 = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
function base58Encode(b: Uint8Array) {
  let n = 0n;
  for (const x of b) n = n * 256n + BigInt(x);
  let out = "";
  while (n > 0n) {
    out = B58[Number(n % 58n)] + out;
    n /= 58n;
  }
  for (const x of b) {
    if (x !== 0) break;
    out = "1" + out;
  }
  return out;
}
function base58Decode(s: string) {
  let n = 0n;
  const t = s.trim();
  for (const c of t) {
    const i = B58.indexOf(c);
    if (i < 0) throw new ToolError(`\u201c${c}\u201d isn't a Base58 character (0, O, I and l are not used).`);
    n = n * 58n + BigInt(i);
  }
  const bytes: number[] = [];
  while (n > 0n) {
    bytes.unshift(Number(n % 256n));
    n /= 256n;
  }
  for (const c of t) {
    if (c !== "1") break;
    bytes.unshift(0);
  }
  return new Uint8Array(bytes);
}

/* html entities */
const NAMED: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: "\u00a0", copy: "\u00a9", reg: "\u00ae", trade: "\u2122", hellip: "\u2026", mdash: "\u2014", ndash: "\u2013", lsquo: "\u2018", rsquo: "\u2019", ldquo: "\u201c", rdquo: "\u201d", euro: "\u20ac", pound: "\u00a3", yen: "\u00a5", cent: "\u00a2", deg: "\u00b0", times: "\u00d7", divide: "\u00f7", middot: "\u00b7", bull: "\u2022", sect: "\u00a7", para: "\u00b6", laquo: "\u00ab", raquo: "\u00bb", larr: "\u2190", rarr: "\u2192", uarr: "\u2191", darr: "\u2193", hearts: "\u2665", frac12: "\u00bd", frac14: "\u00bc", frac34: "\u00be", plusmn: "\u00b1", micro: "\u00b5", iexcl: "\u00a1", iquest: "\u00bf", eacute: "\u00e9", egrave: "\u00e8", aacute: "\u00e1", agrave: "\u00e0", ntilde: "\u00f1", ouml: "\u00f6", uuml: "\u00fc", auml: "\u00e4", szlig: "\u00df", ccedil: "\u00e7" };
export function decodeEntities(s: string) {
  if (typeof document !== "undefined") {
    const ta = document.createElement("textarea");
    ta.innerHTML = s;
    return ta.value;
  }
  return s.replace(/&(#x[0-9a-f]+|#\d+|[a-z0-9]+);/gi, (m, e: string) => {
    if (e[0] === "#") {
      const cp = e[1].toLowerCase() === "x" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      return Number.isFinite(cp) ? String.fromCodePoint(cp) : m;
    }
    return NAMED[e] ?? NAMED[e.toLowerCase()] ?? m;
  });
}
export function encodeEntities(s: string, mode: string) {
  const base = s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  if (mode === "basic") return base;
  return Array.from(base).map((c) => {
    const cp = c.codePointAt(0)!;
    if (cp < 128) return c;
    if (mode === "named") {
      const n = Object.entries(NAMED).find(([, v]) => v === c)?.[0];
      if (n) return `&${n};`;
    }
    return mode === "hex" ? `&#x${cp.toString(16).toUpperCase()};` : `&#${cp};`;
  }).join("");
}

/* ciphers */
function shiftChar(c: string, k: number) {
  const code = c.charCodeAt(0);
  if (code >= 65 && code <= 90) return String.fromCharCode(((code - 65 + k) % 26 + 26) % 26 + 65);
  if (code >= 97 && code <= 122) return String.fromCharCode(((code - 97 + k) % 26 + 26) % 26 + 97);
  return c;
}
const MORSE: Record<string, string> = { A: ".-", B: "-...", C: "-.-.", D: "-..", E: ".", F: "..-.", G: "--.", H: "....", I: "..", J: ".---", K: "-.-", L: ".-..", M: "--", N: "-.", O: "---", P: ".--.", Q: "--.-", R: ".-.", S: "...", T: "-", U: "..-", V: "...-", W: ".--", X: "-..-", Y: "-.--", Z: "--..", "0": "-----", "1": ".----", "2": "..---", "3": "...--", "4": "....-", "5": ".....", "6": "-....", "7": "--...", "8": "---..", "9": "----.", ".": ".-.-.-", ",": "--..--", "?": "..--..", "'": ".----.", "!": "-.-.--", "/": "-..-.", "(": "-.--.", ")": "-.--.-", "&": ".-...", ":": "---...", ";": "-.-.-.", "=": "-...-", "+": ".-.-.", "-": "-....-", _: "..--.-", '"': ".-..-.", $: "...-..-", "@": ".--.-." };
/** Accented letters used on air in German, French, Spanish and the Nordic countries. */
const MORSE_EXTRA: Record<string, string> = { "\u00c5": ".--.-", "\u00c0": ".--.-", "\u00c4": ".-.-", "\u00c6": ".-.-", "\u00c7": "-.-..", "\u00c9": "..-..", "\u00c8": ".-..-", "\u00d1": "--.--", "\u00d6": "---.", "\u00d8": "---.", "\u00dc": "..--" };
const MORSE_REV: Record<string, string> = { ...Object.fromEntries(Object.entries(MORSE).map(([k, v]) => [v, k])), ".--.-": "\u00c0", ".-.-": "\u00c4", "-.-..": "\u00c7", "..-..": "\u00c9", ".-..-": "\u00c8", "--.--": "\u00d1", "---.": "\u00d6", "..--": "\u00dc" };
const MORSE_LIKE: Record<string, string> = { "\u2019": "'", "\u2018": "'", "\u201c": '"', "\u201d": '"', "\u2013": "-", "\u2014": "-", "\u2026": "...", "\u0141": "L" };
/** Morse for one character: its own code, else the plain letter under the accent, else nothing. */
function morseOf(c: string): string {
  const own = MORSE[c] ?? MORSE_EXTRA[c];
  if (own) return own;
  const plain = MORSE_LIKE[c] ?? c.normalize("NFD").replace(/\p{M}/gu, "");
  const codes = Array.from(plain).map((x) => MORSE[x]);
  return codes.length && codes.every(Boolean) ? codes.join(" ") : "";
}
const NATO: Record<string, string> = { A: "Alfa", B: "Bravo", C: "Charlie", D: "Delta", E: "Echo", F: "Foxtrot", G: "Golf", H: "Hotel", I: "India", J: "Juliett", K: "Kilo", L: "Lima", M: "Mike", N: "November", O: "Oscar", P: "Papa", Q: "Quebec", R: "Romeo", S: "Sierra", T: "Tango", U: "Uniform", V: "Victor", W: "Whiskey", X: "X-ray", Y: "Yankee", Z: "Zulu", "0": "Zero", "1": "One", "2": "Two", "3": "Three", "4": "Four", "5": "Five", "6": "Six", "7": "Seven", "8": "Eight", "9": "Niner" };

/* punycode (RFC 3492) */
const PB = 36, TMIN = 1, TMAX = 26, SKEW = 38, DAMP = 700, IBIAS = 72, INIT_N = 128;
function adapt(delta: number, num: number, first: boolean) {
  delta = first ? Math.floor(delta / DAMP) : delta >> 1;
  delta += Math.floor(delta / num);
  let k = 0;
  while (delta > ((PB - TMIN) * TMAX) >> 1) {
    delta = Math.floor(delta / (PB - TMIN));
    k += PB;
  }
  return k + Math.floor(((PB - TMIN + 1) * delta) / (delta + SKEW));
}
const digit = (d: number) => String.fromCharCode(d + 22 + 75 * (d < 26 ? 1 : 0));
function punyEncode(input: string) {
  const cps = Array.from(input, (c) => c.codePointAt(0)!);
  let n = INIT_N, delta = 0, bias = IBIAS;
  let out = cps.filter((c) => c < 128).map((c) => String.fromCharCode(c)).join("");
  const b = out.length;
  let h = b;
  if (b) out += "-";
  while (h < cps.length) {
    const m = Math.min(...cps.filter((c) => c >= n));
    delta += (m - n) * (h + 1);
    n = m;
    for (const c of cps) {
      if (c < n) delta++;
      if (c === n) {
        let q = delta;
        for (let k = PB; ; k += PB) {
          const t = k <= bias ? TMIN : k >= bias + TMAX ? TMAX : k - bias;
          if (q < t) break;
          out += digit(t + ((q - t) % (PB - t)));
          q = Math.floor((q - t) / (PB - t));
        }
        out += digit(q);
        bias = adapt(delta, h + 1, h === b);
        delta = 0;
        h++;
      }
    }
    delta++;
    n++;
  }
  return out;
}
function punyDecode(input: string) {
  const out: number[] = [];
  let n = INIT_N, i = 0, bias = IBIAS;
  let basic = input.lastIndexOf("-");
  if (basic < 0) basic = 0;
  for (let j = 0; j < basic; j++) out.push(input.charCodeAt(j));
  for (let idx = basic > 0 ? basic + 1 : 0; idx < input.length; ) {
    const oldi = i;
    let w = 1;
    for (let k = PB; ; k += PB) {
      if (idx >= input.length) throw new ToolError("Invalid Punycode: the label ends early.");
      const c = input.charCodeAt(idx++);
      const d = c - 48 < 10 ? c - 22 : c - 65 < 26 ? c - 65 : c - 97 < 26 ? c - 97 : PB;
      if (d >= PB) throw new ToolError("Invalid Punycode character.");
      i += d * w;
      const t = k <= bias ? TMIN : k >= bias + TMAX ? TMAX : k - bias;
      if (d < t) break;
      w *= PB - t;
    }
    bias = adapt(i - oldi, out.length + 1, oldi === 0);
    n += Math.floor(i / (out.length + 1));
    i %= out.length + 1;
    out.splice(i++, 0, n);
  }
  return String.fromCodePoint(...out);
}
const mapLabels = (domain: string, f: (l: string) => string) => domain.split(".").map(f).join(".");

function qpEncode(s: string) {
  const b = enc.encode(s);
  let line = "", out = "";
  const push = (t: string) => {
    if (line.length + t.length > 75) {
      out += line + "=\r\n";
      line = "";
    }
    line += t;
  };
  for (let i = 0; i < b.length; i++) {
    const x = b[i];
    if (x === 13 && b[i + 1] === 10) {
      out += line + "\r\n";
      line = "";
      i++;
    } else if (x === 10) {
      out += line + "\r\n";
      line = "";
    } else if ((x >= 33 && x <= 126 && x !== 61) || (x === 32 && b[i + 1] !== 10 && b[i + 1] !== 13 && i + 1 < b.length)) push(String.fromCharCode(x));
    else push("=" + x.toString(16).toUpperCase().padStart(2, "0"));
  }
  return out + line;
}
function qpDecode(s: string) {
  const t = s.replace(/=\r?\n/g, "");
  const bytes: number[] = [];
  for (let i = 0; i < t.length; i++) {
    if (t[i] === "=" && /^[0-9A-Fa-f]{2}$/.test(t.slice(i + 1, i + 3))) {
      bytes.push(parseInt(t.slice(i + 1, i + 3), 16));
      i += 2;
    } else bytes.push(...enc.encode(t[i]));
  }
  return utf8(new Uint8Array(bytes));
}

export const processors: EngineModule = {
  "base64-encoder": (i, o) => {
    let r = bytesToB64(enc.encode(T(i)));
    if (o.urlSafe) r = r.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
    if (o.wrap) r = r.replace(/(.{76})/g, "$1\n").trim();
    return { text: r };
  },
  "base64-decoder": (i) => ({ text: utf8(b64ToBytes(T(i))) }),
  "url-encoder": (i, o) => ({ text: o.mode === "uri" ? encodeURI(T(i)) : o.mode === "form" ? encodeURIComponent(T(i)).replace(/%20/g, "+") : encodeURIComponent(T(i)) }),
  "url-decoder": (i, o) => {
    try {
      const s = o.plusAsSpace !== false ? T(i).replace(/\+/g, " ") : T(i);
      return { text: decodeURIComponent(s) };
    } catch {
      throw new ToolError("This text has a broken percent-escape (like \u201c%E0%A4\u201d cut short). Check that it was copied completely.");
    }
  },
  "html-entity-encoder": (i, o) => ({ text: encodeEntities(T(i), String(o.mode || "basic")) }),
  "html-entity-decoder": (i) => ({ text: decodeEntities(T(i)) }),
  "text-to-binary": (i, o) => ({ text: Array.from(enc.encode(T(i)), (b) => b.toString(2).padStart(8, "0")).join(o.separator === "none" ? "" : " ") }),
  "binary-to-text": (i) => {
    const t = T(i).replace(/[^01]/g, "");
    if (/[^01\s]/.test(T(i).trim())) throw new ToolError("Binary can only contain 0, 1 and spaces.");
    if (t.length % 8) throw new ToolError(`Binary must be in groups of 8 bits; you have ${t.length} bits, which isn't a multiple of 8.`);
    const b = new Uint8Array(t.length / 8);
    for (let k = 0; k < b.length; k++) b[k] = parseInt(t.slice(k * 8, k * 8 + 8), 2);
    return { text: utf8(b) };
  },
  "text-to-hex": (i, o) => {
    const h = toHex(enc.encode(T(i)), o.separator === "space" ? " " : o.separator === "colon" ? ":" : "");
    return { text: o.upper ? h.toUpperCase() : h };
  },
  "hex-to-text": (i) => ({ text: utf8(hexToBytes(T(i))) }),
  "text-to-ascii": (i, o) => {
    const cps = Array.from(T(i), (c) => c.codePointAt(0)!);
    const base = Number(o.base || 10);
    return { text: cps.map((c) => (base === 16 ? c.toString(16).toUpperCase() : base === 8 ? c.toString(8) : String(c))).join(" ") };
  },
  "ascii-to-text": (i, o) => {
    const base = Number(o.base || 10);
    const parts = T(i).trim().split(/[\s,;]+/).filter(Boolean);
    return {
      text: parts.map((p) => {
        const n = parseInt(p, base);
        if (!Number.isFinite(n) || n < 0 || n > 0x10ffff) throw new ToolError(`\u201c${p}\u201d isn't a valid character code in base ${base}.`);
        return String.fromCodePoint(n);
      }).join(""),
    };
  },
  "unicode-escape": (i, o) => {
    const fmt = String(o.format || "js");
    return {
      text: Array.from(T(i)).map((c) => {
        const cp = c.codePointAt(0)!;
        if (cp < 128 && !o.all) return c;
        if (fmt === "u+") return `U+${cp.toString(16).toUpperCase().padStart(4, "0")} `;
        if (fmt === "css") return `\\${cp.toString(16).toUpperCase()} `;
        if (fmt === "html") return `&#x${cp.toString(16).toUpperCase()};`;
        if (cp > 0xffff) return fmt === "es6" ? `\\u{${cp.toString(16)}}` : c.split("").map((u) => `\\u${u.charCodeAt(0).toString(16).padStart(4, "0")}`).join("");
        return `\\u${cp.toString(16).padStart(4, "0")}`;
      }).join("").trimEnd(),
    };
  },
  "unicode-unescape": (i) => ({
    text: T(i)
      .replace(/\\u\{([0-9a-fA-F]+)\}/g, (_m, h) => String.fromCodePoint(parseInt(h, 16)))
      .replace(/\\u([0-9a-fA-F]{4})/g, (_m, h) => String.fromCharCode(parseInt(h, 16)))
      .replace(/U\+([0-9a-fA-F]{4,6})\s?/g, (_m, h) => String.fromCodePoint(parseInt(h, 16)))
      .replace(/\\x([0-9a-fA-F]{2})/g, (_m, h) => String.fromCharCode(parseInt(h, 16))),
  }),
  "unicode-inspector": (i) => {
    const s = T(i);
    const rows = Array.from(s).slice(0, 2000).map((c) => {
      const cp = c.codePointAt(0)!;
      return [c === " " ? "\u2420" : c === "\n" ? "\u21b5" : c, `U+${cp.toString(16).toUpperCase().padStart(4, "0")}`, cp, toHex(enc.encode(c), " ").toUpperCase(), cp > 0xffff ? "2" : "1", /\p{L}/u.test(c) ? "Letter" : /\p{N}/u.test(c) ? "Number" : /\p{P}/u.test(c) ? "Punctuation" : /\p{Z}|\s/u.test(c) ? "Space" : /\p{M}/u.test(c) ? "Mark" : /\p{S}/u.test(c) ? "Symbol" : /\p{C}/u.test(c) ? "Control/format" : "Other"];
    });
    return { table: { columns: ["Char", "Code point", "Decimal", "UTF-8 bytes", "UTF-16 units", "Type"], rows }, notes: Array.from(s).length > 2000 ? ["Showing the first 2,000 characters."] : [] };
  },
  "rot13": (i) => ({ text: Array.from(T(i), (c) => shiftChar(c, 13)).join("") }),
  "rot47": (i) => ({ text: Array.from(T(i), (c) => { const x = c.charCodeAt(0); return x >= 33 && x <= 126 ? String.fromCharCode(33 + ((x + 14) % 94)) : c; }).join("") }),
  "caesar-cipher": (i, o) => {
    const k = Math.trunc(Number(o.shift ?? 3)) * (o.mode === "decode" ? -1 : 1);
    return { text: Array.from(T(i), (c) => shiftChar(c, k)).join("") };
  },
  "vigenere-cipher": (i, o) => {
    const key = String(o.key ?? "").toUpperCase().replace(/[^A-Z]/g, "");
    if (!key) throw new ToolError("Enter a key made of letters (A\u2013Z).");
    let j = 0;
    const dir = o.mode === "decode" ? -1 : 1;
    return {
      text: Array.from(T(i), (c) => {
        if (!/[A-Za-z]/.test(c)) return c;
        const k = key.charCodeAt(j++ % key.length) - 65;
        return shiftChar(c, k * dir);
      }).join(""),
    };
  },
  "atbash-cipher": (i) => ({
    text: Array.from(T(i), (c) => {
      const x = c.charCodeAt(0);
      if (x >= 65 && x <= 90) return String.fromCharCode(155 - x);
      if (x >= 97 && x <= 122) return String.fromCharCode(219 - x);
      return c;
    }).join(""),
  }),
  "xor-cipher": (i, o) => {
    const key = enc.encode(String(o.key ?? ""));
    if (!key.length) throw new ToolError("Enter a key to XOR with.");
    if (o.mode === "decode") {
      const b = hexToBytes(T(i));
      return { text: utf8(b.map((x, k) => x ^ key[k % key.length])) };
    }
    const b = enc.encode(T(i)).map((x, k) => x ^ key[k % key.length]);
    return { text: toHex(b), notes: ["XOR with a repeating key is a teaching demo, not encryption. It is trivially breakable."] };
  },
  "morse-code-translator": (i, o) => {
    const s = T(i).trim();
    const looksMorse = /^[.\-\s/|\u2022\u00b7\u22c5\u2219\u2026\u2010-\u2015\u2212_]+$/.test(s);
    const mode = o.mode === "auto" || !o.mode ? (looksMorse ? "decode" : "encode") : o.mode;
    if (mode === "decode") {
      // phones and word processors swap in \u2022 \u00b7 \u2013 \u2014 \u2212; read them as dots and dashes
      const plain = s.replace(/[\u2022\u00b7\u22c5\u2219]/g, ".").replace(/\u2026/g, "...").replace(/[\u2010-\u2015\u2212_]/g, "-");
      const unknown = new Set<string>();
      const read = (c: string) => {
        if (!c || MORSE_REV[c]) return MORSE_REV[c] ?? "";
        unknown.add(c);
        return "\ufffd";
      };
      const text = plain.split(/\s*(?:\/|\|)\s*|\s{3,}|\s*\n\s*/).map((w) => w.trim().split(/\s+/).map(read).join("")).join(" ");
      return { text, warnings: unknown.size ? [`Not a Morse letter: ${[...unknown].slice(0, 8).join("  ")}. Check that there is a space between letters.`] : [] };
    }
    const skipped = new Set<string>();
    const text = s.toUpperCase().normalize("NFC").split(/\s+/).map((w) => Array.from(w).map((c) => {
      const m = morseOf(c);
      if (!m) skipped.add(c);
      return m;
    }).filter(Boolean).join(" ")).filter(Boolean).join(" / ");
    return { text, warnings: skipped.size ? [`Morse has no code for ${[...skipped].slice(0, 12).join(" ")}, so ${skipped.size > 1 ? "they were" : "it was"} left out.`] : [] };
  },
  "nato-phonetic-alphabet": (i) => ({ text: Array.from(T(i).toUpperCase()).map((c) => (NATO[c] ? NATO[c] : c === " " ? "(space)" : c)).filter((x) => x.trim()).join(" ") }),
  "string-escaper": (i, o) => {
    const lang = String(o.lang || "json");
    const s = T(i);
    if (lang === "json") return { text: JSON.stringify(s).slice(1, -1) };
    if (lang === "js") return { text: s.replace(/\\/g, "\\\\").replace(/'/g, "\\'").replace(/"/g, '\\"').replace(/`/g, "\\`").replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/\t/g, "\\t").replace(/\$\{/g, "\\${") };
    if (lang === "csv") return { text: /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s };
    if (lang === "sql") return { text: s.replace(/'/g, "''") };
    if (lang === "regex") return { text: s.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&") };
    if (lang === "xml") return { text: encodeEntities(s, "basic") };
    if (lang === "shell") return { text: `'${s.replace(/'/g, "'\\''")}'` };
    return { text: s };
  },
  "string-unescaper": (i, o) => {
    const s = T(i);
    const lang = String(o.lang || "json");
    if (lang === "json" || lang === "js") {
      try {
        // JS also allows \xNN; JSON doesn't, so rewrite it as \u00NN (only when the backslash itself isn't escaped)
        const js = lang === "js" ? s.replace(/(?<!\\)((?:\\\\)*)\\x([0-9a-fA-F]{2})/g, "$1\\u00$2") : s;
        return { text: JSON.parse(`"${js.replace(/\\'/g, "'").replace(/\\`/g, "`").replace(/\\\$/g, "$").replace(/(?<!\\)"/g, '\\"').replace(/\n/g, "\\n")}"`) };
      } catch {
        throw new ToolError("This contains an invalid escape sequence (for example a lone backslash at the end).");
      }
    }
    if (lang === "csv") return { text: s.replace(/^"([\s\S]*)"$/, "$1").replace(/""/g, '"') };
    if (lang === "sql") return { text: s.replace(/''/g, "'") };
    if (lang === "xml") return { text: decodeEntities(s) };
    return { text: s };
  },
  "base32-encoder": (i) => ({ text: base32Encode(enc.encode(T(i))) }),
  "base32-decoder": (i) => ({ text: utf8(base32Decode(T(i))) }),
  "base58-encoder": (i) => ({ text: base58Encode(enc.encode(T(i))) }),
  "base58-decoder": (i) => ({ text: utf8(base58Decode(T(i))) }),
  "punycode-converter": (i, o) => {
    const lines = T(i).split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    return {
      text: lines.map((d) =>
        o.mode === "decode"
          ? mapLabels(d.toLowerCase(), (l) => (l.startsWith("xn--") ? punyDecode(l.slice(4)) : l))
          : mapLabels(d.toLowerCase(), (l) => (/[^\x00-\x7f]/.test(l) ? "xn--" + punyEncode(l) : l)),
      ).join("\n"),
    };
  },
  "quoted-printable-encoder": (i) => ({ text: qpEncode(T(i)) }),
  "quoted-printable-decoder": (i) => ({ text: qpDecode(T(i)) }),
  "utf8-encoder": (i) => ({ text: toHex(enc.encode(T(i)), " ").toUpperCase(), stats: [{ label: "Bytes", value: String(enc.encode(T(i)).length) }] }),
  "utf8-decoder": (i) => ({ text: utf8(hexToBytes(T(i)), "bytes") }),
};
