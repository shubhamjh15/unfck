import { ToolError, type EngineModule, type ProcessingContext, type ToolInput } from "@/registry/types";

const enc = new TextEncoder();

type Algo =
  | "md5" | "sha1" | "sha224" | "sha256" | "sha384" | "sha512" | "sha3-224" | "sha3-256" | "sha3-384" | "sha3-512" | "keccak-256" | "keccak-512"
  | "blake2b" | "blake2s" | "blake3" | "crc32" | "crc32c" | "xxhash32" | "xxhash64" | "xxhash3" | "xxhash128" | "ripemd160" | "whirlpool" | "sm3" | "adler32";

export const ALGOS: { id: Algo; label: string; legacy?: string }[] = [
  { id: "md5", label: "MD5", legacy: "MD5 is broken for security; use it only as a checksum." },
  { id: "sha1", label: "SHA-1", legacy: "SHA-1 has practical collisions; don't use it for signatures or passwords." },
  { id: "sha224", label: "SHA-224" },
  { id: "sha256", label: "SHA-256" },
  { id: "sha384", label: "SHA-384" },
  { id: "sha512", label: "SHA-512" },
  { id: "sha3-224", label: "SHA3-224" },
  { id: "sha3-256", label: "SHA3-256" },
  { id: "sha3-384", label: "SHA3-384" },
  { id: "sha3-512", label: "SHA3-512" },
  { id: "keccak-256", label: "Keccak-256 (Ethereum)" },
  { id: "blake2b", label: "BLAKE2b-512" },
  { id: "blake2s", label: "BLAKE2s-256" },
  { id: "blake3", label: "BLAKE3" },
  { id: "ripemd160", label: "RIPEMD-160" },
  { id: "whirlpool", label: "Whirlpool" },
  { id: "sm3", label: "SM3" },
  { id: "crc32", label: "CRC-32" },
  { id: "crc32c", label: "CRC-32C" },
  { id: "adler32", label: "Adler-32" },
  { id: "xxhash32", label: "xxHash32" },
  { id: "xxhash64", label: "xxHash64" },
  { id: "xxhash3", label: "XXH3-64" },
  { id: "xxhash128", label: "XXH3-128" },
];

async function hasher(algo: Algo) {
  const hw = await import("hash-wasm");
  switch (algo) {
    case "md5": return hw.createMD5();
    case "sha1": return hw.createSHA1();
    case "sha224": return hw.createSHA224();
    case "sha256": return hw.createSHA256();
    case "sha384": return hw.createSHA384();
    case "sha512": return hw.createSHA512();
    case "sha3-224": return hw.createSHA3(224);
    case "sha3-256": return hw.createSHA3(256);
    case "sha3-384": return hw.createSHA3(384);
    case "sha3-512": return hw.createSHA3(512);
    case "keccak-256": return hw.createKeccak(256);
    case "keccak-512": return hw.createKeccak(512);
    case "blake2b": return hw.createBLAKE2b(512);
    case "blake2s": return hw.createBLAKE2s(256);
    case "blake3": return hw.createBLAKE3();
    case "crc32": return hw.createCRC32();
    case "crc32c": return hw.createCRC32(0x82f63b78);
    case "adler32": return hw.createAdler32();
    case "xxhash32": return hw.createXXHash32();
    case "xxhash64": return hw.createXXHash64();
    case "xxhash3": return hw.createXXHash3();
    case "xxhash128": return hw.createXXHash128();
    case "ripemd160": return hw.createRIPEMD160();
    case "whirlpool": return hw.createWhirlpool();
    case "sm3": return hw.createSM3();
  }
  throw new ToolError(`Unknown algorithm ${algo}`);
}

export async function hashBytes(algo: Algo, data: Uint8Array) {
  const h = await hasher(algo);
  h.init();
  h.update(data);
  return h.digest("hex") as string;
}

/** Streams a file through the hasher in 4 MB chunks with real progress. */
export async function hashFile(algo: Algo, file: Blob, ctx?: ProcessingContext, part = [0, 1]) {
  const h = await hasher(algo);
  h.init();
  const CHUNK = 4 * 1024 * 1024;
  for (let off = 0; off < file.size; off += CHUNK) {
    if (ctx?.signal.aborted) throw new DOMException("Cancelled", "AbortError");
    const buf = new Uint8Array(await file.slice(off, off + CHUNK).arrayBuffer());
    h.update(buf);
    ctx?.progress(part[0] + ((off + buf.length) / Math.max(1, file.size)) * (part[1] - part[0]), "Hashing");
  }
  return h.digest("hex") as string;
}

const T = (i: ToolInput) => i.text ?? "";
const cased = (h: string, o: Record<string, any>) => (o.upper ? h.toUpperCase() : h);
const legacyNote = (a: Algo) => ALGOS.find((x) => x.id === a)?.legacy;

const files = (i: ToolInput, min = 1) => {
  const f = i.files ?? [];
  if (f.length < min) throw new ToolError(min === 1 ? "Choose a file first." : `Choose at least ${min} files.`);
  return f;
};

function hexOrB64(bytes: ArrayBuffer, fmt: string) {
  const b = new Uint8Array(bytes);
  if (fmt === "base64") {
    let s = "";
    for (const x of b) s += String.fromCharCode(x);
    return btoa(s);
  }
  return Array.from(b, (x) => x.toString(16).padStart(2, "0")).join("");
}

export const processors: EngineModule = {
  /** single-algorithm text hash; algo from params */
  "text-hash": async (i, o, ctx) => {
    const algo = ctx.params.algo as Algo;
    const h = cased(await hashBytes(algo, enc.encode(T(i))), o);
    const note = legacyNote(algo);
    return { text: h, warnings: note ? [note] : undefined };
  },
  "hash-generator": async (i, o) => {
    const data = enc.encode(T(i));
    const rows: string[][] = [];
    for (const a of ALGOS) rows.push([a.label, cased(await hashBytes(a.id, data), o)]);
    return { table: { columns: ["Algorithm", "Hash"], rows }, text: rows.map((r) => `${r[0]}: ${r[1]}`).join("\n") };
  },
  "file-hash": async (i, o, ctx) => {
    const algos = (ctx.params.algos as Algo[] | undefined) ?? [String(o.algo || "sha256") as Algo];
    const fs = files(i);
    const rows: string[][] = [];
    let k = 0;
    const total = fs.length * algos.length;
    for (const f of fs)
      for (const a of algos) {
        rows.push([f.name, ALGOS.find((x) => x.id === a)!.label, cased(await hashFile(a, f, ctx, [k / total, (k + 1) / total]), o)]);
        k++;
      }
    return {
      table: { columns: ["File", "Algorithm", "Hash"], rows },
      text: rows.map((r) => `${r[2]}  ${r[0]}`).join("\n"),
      warnings: algos.map(legacyNote).filter(Boolean) as string[],
    };
  },
  "checksum-verifier": async (i, o, ctx) => {
    const [f] = files(i);
    const expected = String(o.expected ?? "").trim().toLowerCase().replace(/\s+/g, "");
    if (!/^[0-9a-f]{8,128}$/.test(expected)) throw new ToolError("Paste the expected checksum (hex) published by the file's source.");
    const byLen: Record<number, Algo[]> = { 8: ["crc32", "adler32"], 32: ["md5"], 40: ["sha1", "ripemd160"], 56: ["sha224", "sha3-224"], 64: ["sha256", "sha3-256", "blake2s", "blake3"], 96: ["sha384", "sha3-384"], 128: ["sha512", "sha3-512", "blake2b", "whirlpool"] };
    const cands = o.algo && o.algo !== "auto" ? [o.algo as Algo] : byLen[expected.length] ?? [];
    if (!cands.length) throw new ToolError(`A ${expected.length}-character checksum doesn't match a known algorithm. Pick the algorithm manually.`);
    for (let k = 0; k < cands.length; k++) {
      const h = await hashFile(cands[k], f, ctx, [k / cands.length, (k + 1) / cands.length]);
      if (h === expected) return { stats: [{ label: "Result", value: "Match \u2713" }, { label: "Algorithm", value: ALGOS.find((x) => x.id === cands[k])!.label }, { label: "Checksum", value: h }] };
    }
    return { stats: [{ label: "Result", value: "No match \u2717" }, { label: "Algorithms tried", value: cands.map((c) => ALGOS.find((x) => x.id === c)!.label).join(", ") }], warnings: ["The file differs from the one the checksum was made for, or the checksum uses another algorithm."] };
  },
  "file-hash-comparator": async (i, o, ctx) => {
    const fs = files(i, 2);
    const algo = (o.algo || "sha256") as Algo;
    const hs: string[] = [];
    for (let k = 0; k < fs.length; k++) hs.push(await hashFile(algo, fs[k], ctx, [k / fs.length, (k + 1) / fs.length]));
    const same = hs.every((h) => h === hs[0]);
    return { stats: [{ label: "Identical", value: same ? "Yes, all files are byte-for-byte identical" : "No, the files differ" }], table: { columns: ["File", "Size", ALGOS.find((x) => x.id === algo)!.label], rows: fs.map((f, k) => [f.name, `${f.size.toLocaleString("en-US")} B`, hs[k]]) } };
  },
  "duplicate-file-checker": async (i, _o, ctx) => {
    const fs = files(i, 2);
    const map = new Map<string, File[]>();
    for (let k = 0; k < fs.length; k++) {
      const h = await hashFile("sha256", fs[k], ctx, [k / fs.length, (k + 1) / fs.length]);
      map.set(h, [...(map.get(h) ?? []), fs[k]]);
    }
    const groups = [...map.entries()].filter(([, v]) => v.length > 1);
    return {
      stats: [{ label: "Files checked", value: String(fs.length) }, { label: "Duplicate groups", value: String(groups.length) }],
      table: { columns: ["Group", "Files", "SHA-256"], rows: groups.map(([h, v], k) => [String(k + 1), v.map((f) => f.name).join(", "), h]) },
      notes: groups.length ? [] : ["No duplicates: every file is unique."],
    };
  },
  "text-hash-comparator": async (i, o) => {
    const algo = (o.algo || "sha256") as Algo;
    const a = await hashBytes(algo, enc.encode(T(i)));
    const b = await hashBytes(algo, enc.encode(i.text2 ?? ""));
    return { stats: [{ label: "Identical", value: a === b ? "Yes" : "No" }, { label: "Hash A", value: a }, { label: "Hash B", value: b }] };
  },
  "hash-comparator": (i) => {
    const norm = (x: string) => x.replace(/[\s:]+/g, "").toLowerCase();
    const a = norm(T(i));
    const b = norm(i.text2 ?? "");
    if (!a || !b) throw new ToolError("Paste a hash in each box.");
    return { stats: [{ label: "Match", value: a === b ? "Yes \u2713" : "No \u2717" }] };
  },
  "hmac-generator": async (i, o) => {
    const key = String(o.key ?? "");
    if (!key) throw new ToolError("Enter the secret key. It stays on this page and is never stored.");
    const hash = String(o.algo || "SHA-256");
    if (hash === "MD5") {
      const hw = await import("hash-wasm");
      const hm = await hw.createHMAC(hw.createMD5(), enc.encode(key));
      hm.init();
      hm.update(enc.encode(T(i)));
      return { text: hm.digest("hex") as string, warnings: ["HMAC-MD5 is legacy. Prefer HMAC-SHA-256."] };
    }
    const k = await crypto.subtle.importKey("raw", enc.encode(key), { name: "HMAC", hash }, false, ["sign"]);
    const sig = await crypto.subtle.sign("HMAC", k, enc.encode(T(i)));
    return { text: hexOrB64(sig, String(o.format || "hex")) };
  },
  "bcrypt-generator": async (i, o) => {
    const pw = T(i);
    if (!pw) throw new ToolError("Type the password to hash.");
    if (enc.encode(pw).length > 72) throw new ToolError("bcrypt only uses the first 72 bytes of a password. Shorten it or use Argon2.");
    const { bcrypt } = await import("hash-wasm");
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const cost = Math.max(4, Math.min(15, Number(o.cost ?? 10)));
    return { text: await bcrypt({ password: pw, salt, costFactor: cost, outputType: "encoded" }) };
  },
  "bcrypt-verifier": async (i) => {
    const { bcryptVerify } = await import("hash-wasm");
    const hash = (i.text2 ?? "").trim();
    if (!/^\$2[abxy]?\$\d{2}\$[./A-Za-z0-9]{53}$/.test(hash)) throw new ToolError("That doesn't look like a bcrypt hash (it should start with $2a$, $2b$ or $2y$ and be 60 characters).");
    const ok = await bcryptVerify({ password: T(i), hash });
    return { stats: [{ label: "Password matches", value: ok ? "Yes \u2713" : "No \u2717" }] };
  },
  "argon2-generator": async (i, o) => {
    const pw = T(i);
    if (!pw) throw new ToolError("Type the password to hash.");
    const { argon2id } = await import("hash-wasm");
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const h = await argon2id({ password: pw, salt, parallelism: Number(o.parallelism ?? 1), iterations: Number(o.iterations ?? 3), memorySize: Number(o.memory ?? 65536), hashLength: 32, outputType: "encoded" });
    return { text: h };
  },
  "argon2-verifier": async (i) => {
    const { argon2Verify } = await import("hash-wasm");
    const hash = (i.text2 ?? "").trim();
    if (!hash.startsWith("$argon2")) throw new ToolError("That doesn't look like an Argon2 hash (it should start with $argon2id$, $argon2i$ or $argon2d$).");
    try {
      return { stats: [{ label: "Password matches", value: (await argon2Verify({ password: T(i), hash })) ? "Yes \u2713" : "No \u2717" }] };
    } catch {
      throw new ToolError("The Argon2 hash is malformed.");
    }
  },
  "pbkdf2-generator": async (i, o) => {
    const pw = T(i);
    if (!pw) throw new ToolError("Type the password.");
    const saltStr = String(o.salt ?? "");
    const salt = saltStr ? enc.encode(saltStr) : crypto.getRandomValues(new Uint8Array(16));
    const iterations = Math.max(1, Number(o.iterations ?? 600000));
    const key = await crypto.subtle.importKey("raw", enc.encode(pw), "PBKDF2", false, ["deriveBits"]);
    const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt, iterations, hash: String(o.hash || "SHA-256") }, key, Number(o.length ?? 32) * 8);
    return { text: hexOrB64(bits, "hex"), stats: [{ label: "Salt (hex)", value: Array.from(salt, (x) => x.toString(16).padStart(2, "0")).join("") }, { label: "Iterations", value: iterations.toLocaleString("en-US") }] };
  },
  "password-strength-checker": async (i) => {
    const pw = T(i);
    if (!pw) return { stats: [{ label: "Strength", value: "\u2014" }] };
    const sets = [/[a-z]/, /[A-Z]/, /[0-9]/, /[^a-zA-Z0-9]/];
    let pool = 0;
    if (sets[0].test(pw)) pool += 26;
    if (sets[1].test(pw)) pool += 26;
    if (sets[2].test(pw)) pool += 10;
    if (sets[3].test(pw)) pool += 33;
    if (/[^\x00-\x7f]/.test(pw)) pool += 100;
    const len = Array.from(pw).length;
    let bits = len * Math.log2(Math.max(pool, 2));
    const warnings: string[] = [];
    const COMMON = ["password", "123456", "qwerty", "letmein", "welcome", "admin", "iloveyou", "monkey", "dragon", "football", "abc123", "111111", "sunshine", "princess", "passw0rd"];
    const low = pw.toLowerCase();
    if (COMMON.some((c) => low.includes(c))) {
      bits = Math.min(bits, 20);
      warnings.push("Contains a very common password. Attackers try these first.");
    }
    if (/(.)\1{2,}/.test(pw)) {
      bits *= 0.8;
      warnings.push("Repeated characters make it easier to guess.");
    }
    if (/(0123|1234|2345|3456|4567|5678|6789|abcd|bcde|qwer|asdf|zxcv)/i.test(pw)) {
      bits *= 0.75;
      warnings.push("Contains a keyboard or number sequence.");
    }
    if (/(19|20)\d{2}/.test(pw)) warnings.push("Contains a year, which is often guessable.");
    const guesses = Math.pow(2, bits);
    const secs = guesses / 1e10; // 10 billion guesses/sec offline fast hash
    const human = (s: number) => (s < 1 ? "instantly" : s < 3600 ? `${Math.round(s / 60)} minutes` : s < 86400 * 365 ? `${Math.round(s / 86400)} days` : s < 86400 * 365 * 1e6 ? `${Math.round(s / (86400 * 365)).toLocaleString("en-US")} years` : "millions of years+");
    const label = bits < 28 ? "Very weak" : bits < 36 ? "Weak" : bits < 60 ? "Fair" : bits < 80 ? "Strong" : "Very strong";
    return {
      stats: [
        { label: "Strength", value: label },
        { label: "Estimated entropy", value: `${Math.round(bits)} bits` },
        { label: "Length", value: String(len) },
        { label: "Offline crack time (10\u00b9\u2070 guesses/s)", value: human(secs) },
      ],
      warnings,
      notes: ["This is a pattern-based estimate. It can't know if the password was leaked in a breach, and it never leaves this page."],
    };
  },
};
