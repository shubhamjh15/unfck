import { readFile, stat } from "node:fs/promises";
import { basename } from "node:path";
import { UnfckError } from "./errors";
import type { ToolEntry } from "./manifest";
import { mimeOf } from "./mime";
import type { FileInput, RunInput } from "./types";

export interface RawFile {
  name: string;
  type: string;
  data: Uint8Array;
}

export interface Prepared {
  text?: string;
  text2?: string;
  files?: RawFile[];
}

const bytes = async (d: Uint8Array | ArrayBuffer | Blob): Promise<Uint8Array> => {
  if (d instanceof Uint8Array) return d;
  if (d instanceof ArrayBuffer) return new Uint8Array(d);
  if (typeof Blob !== "undefined" && d instanceof Blob) return new Uint8Array(await d.arrayBuffer());
  if (ArrayBuffer.isView(d)) return new Uint8Array((d as ArrayBufferView).buffer, (d as ArrayBufferView).byteOffset, (d as ArrayBufferView).byteLength);
  throw new UnfckError("BAD_INPUT", "A file's data must be a Uint8Array, Buffer, ArrayBuffer or Blob.");
};

async function one(f: FileInput, i: number): Promise<RawFile> {
  if (typeof f === "string") {
    let st;
    try {
      st = await stat(f);
    } catch {
      throw new UnfckError("BAD_INPUT", `Can't read “${f}”: no such file.`);
    }
    if (!st.isFile()) throw new UnfckError("BAD_INPUT", `“${f}” is a folder, not a file.`);
    const name = basename(f);
    return { name, type: mimeOf(name), data: new Uint8Array(await readFile(f)) };
  }
  if (typeof Blob !== "undefined" && f instanceof Blob) {
    const name = (f as File).name || `file-${i + 1}`;
    return { name, type: f.type || mimeOf(name), data: await bytes(f) };
  }
  if (f && typeof f === "object" && "data" in f) {
    const name = String(f.name || `file-${i + 1}`);
    return { name, type: f.type ?? mimeOf(name), data: await bytes(f.data) };
  }
  throw new UnfckError("BAD_INPUT", `File ${i + 1} must be a path, a Blob/File, or { name, data }.`);
}

export async function prepareInput(tool: ToolEntry, input: RunInput = {}): Promise<Prepared> {
  if (input === null || typeof input !== "object") throw new UnfckError("BAD_INPUT", `${tool.id}: the input must be an object like { text } or { files }.`);
  const out: Prepared = {};
  if (tool.kind === "text" || tool.kind === "text2") {
    if (input.files?.length) {
      // a text file stands in for the text (as the site's "load a file" does); the file itself is
      // passed along too, for tools that name their output after it
      if (tool.kind !== "text" || input.files.length > 1 || input.text !== undefined) throw new UnfckError("BAD_INPUT", `${tool.id} takes text. Pass { text: "..." }${tool.kind === "text2" ? ' and { text2: "..." }' : " or one text file"}.`);
      const f = await one(input.files[0], 0);
      out.text = new TextDecoder().decode(f.data);
      out.files = [f];
      return out;
    }
    if (input.text !== undefined && typeof input.text !== "string") throw new UnfckError("BAD_INPUT", `${tool.id}: text must be a string.`);
    if (input.text2 !== undefined && typeof input.text2 !== "string") throw new UnfckError("BAD_INPUT", `${tool.id}: text2 must be a string.`);
    out.text = input.text ?? "";
    if (tool.kind === "text2") out.text2 = input.text2 ?? "";
  } else if (tool.kind === "file") {
    if (input.text !== undefined) throw new UnfckError("BAD_INPUT", `${tool.id} takes files, not text. Pass { files: ["path/to/file"] }.`);
    if (input.files !== undefined && !Array.isArray(input.files)) throw new UnfckError("BAD_INPUT", `${tool.id}: files must be an array.`);
    out.files = await Promise.all((input.files ?? []).map(one));
  } else if (input.text !== undefined || input.files?.length) {
    throw new UnfckError("BAD_INPUT", `${tool.id} takes only options${tool.kind === "form" ? " (its fields)" : ""}, no text or files.`);
  }
  return out;
}
