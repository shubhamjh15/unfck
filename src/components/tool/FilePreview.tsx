"use client";

import { useEffect, useState } from "react";

/**
 * What a file looks like before you run a tool on it: a real thumbnail
 * (first PDF page, the image itself, a video frame) and one useful fact
 * (page count, pixel size, duration). Everything is read locally.
 */
export interface FileInfo {
  thumb?: string;
  detail?: string;
  /** the file can't be processed as-is (for example a password-protected PDF) */
  warn?: string;
}

const MAX_PREVIEW = 300 * 1024 * 1024;
const ext = (f: File) => f.name.split(".").pop()?.toLowerCase() ?? "";
const isPdf = (f: File) => f.type === "application/pdf" || ext(f) === "pdf";
const clock = (s: number) => {
  if (!Number.isFinite(s)) return "";
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = Math.round(s % 60);
  return h ? `${h}:${String(m).padStart(2, "0")}:${String(x).padStart(2, "0")}` : `${m}:${String(x).padStart(2, "0")}`;
};
const toBlobUrl = (c: HTMLCanvasElement) => new Promise<string | undefined>((res) => c.toBlob((b) => res(b ? URL.createObjectURL(b) : undefined), "image/jpeg", 0.8));

async function pdfInfo(f: File): Promise<FileInfo> {
  const { pdfjs } = await import("@/components/studio/pdf/pdfdoc");
  const p = await pdfjs();
  const task = p.getDocument({ data: new Uint8Array(await f.arrayBuffer()), useSystemFonts: true });
  try {
    const doc = await task.promise;
    const n = doc.numPages;
    const page = await doc.getPage(1);
    const v = page.getViewport({ scale: 1 });
    const scale = 120 / v.width;
    const vp = page.getViewport({ scale });
    const c = document.createElement("canvas");
    c.width = Math.ceil(vp.width);
    c.height = Math.ceil(vp.height);
    const g = c.getContext("2d")!;
    g.fillStyle = "#fff";
    g.fillRect(0, 0, c.width, c.height);
    await page.render({ canvasContext: g, viewport: vp, canvas: c } as Parameters<typeof page.render>[0]).promise;
    const thumb = await toBlobUrl(c);
    return { thumb, detail: `${n} ${n === 1 ? "page" : "pages"}` };
  } catch (e) {
    const name = (e as { name?: string })?.name;
    if (name === "PasswordException") return { detail: "Password-protected", warn: "This PDF is locked. Unlock it first with Unlock PDF." };
    return { detail: "Couldn't read this PDF", warn: "The file may be damaged. Try Repair PDF." };
  } finally {
    void task.destroy();
  }
}

function imageInfo(f: File): Promise<FileInfo> {
  return new Promise((res) => {
    const url = URL.createObjectURL(f);
    const img = new Image();
    img.onload = () => res({ thumb: url, detail: `${img.naturalWidth} × ${img.naturalHeight}` });
    img.onerror = () => {
      URL.revokeObjectURL(url);
      res({ detail: ext(f) === "heic" || ext(f) === "heif" ? "HEIC photo" : undefined });
    };
    img.src = url;
  });
}

function mediaInfo(f: File, video: boolean): Promise<FileInfo> {
  return new Promise((res) => {
    const url = URL.createObjectURL(f);
    const el = document.createElement(video ? "video" : "audio");
    el.preload = "metadata";
    el.muted = true;
    const done = (info: FileInfo) => {
      el.removeAttribute("src");
      el.load();
      URL.revokeObjectURL(url);
      res(info);
    };
    const t = setTimeout(() => done({}), 8000);
    el.onerror = () => {
      clearTimeout(t);
      done({});
    };
    el.onloadedmetadata = () => {
      const d = clock(el.duration);
      if (!video) {
        clearTimeout(t);
        return done({ detail: d });
      }
      const v = el as HTMLVideoElement;
      v.onseeked = async () => {
        clearTimeout(t);
        const c = document.createElement("canvas");
        const w = 160;
        c.width = w;
        c.height = Math.round((w * (v.videoHeight || 9)) / (v.videoWidth || 16));
        try {
          c.getContext("2d")!.drawImage(v, 0, 0, c.width, c.height);
          done({ thumb: await toBlobUrl(c), detail: [d, v.videoWidth ? `${v.videoWidth} × ${v.videoHeight}` : ""].filter(Boolean).join(" · ") });
        } catch {
          done({ detail: d });
        }
      };
      v.currentTime = Math.min(1, (el.duration || 2) / 4);
    };
    el.src = url;
  });
}

export function useFileInfo(file: File): FileInfo {
  const [info, setInfo] = useState<FileInfo>({});
  useEffect(() => {
    let alive = true;
    let made: string | undefined;
    if (file.size > MAX_PREVIEW) return;
    const job = isPdf(file) ? pdfInfo(file) : file.type.startsWith("image/") ? imageInfo(file) : file.type.startsWith("video/") ? mediaInfo(file, true) : file.type.startsWith("audio/") ? mediaInfo(file, false) : Promise.resolve<FileInfo>({});
    job
      .then((i) => {
        made = i.thumb;
        if (alive) setInfo(i);
        else if (i.thumb) URL.revokeObjectURL(i.thumb);
      })
      .catch(() => {});
    return () => {
      alive = false;
      if (made) URL.revokeObjectURL(made);
      setInfo({});
    };
  }, [file]);
  return info;
}

export function FileThumb({ file, info }: { file: File; info: FileInfo }) {
  const kind = isPdf(file) ? "pdf" : file.type.split("/")[0] || "file";
  return (
    <span className="fileitem__thumb" data-kind={kind}>
      {info.thumb ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={info.thumb} alt="" />
      ) : (
        (ext(file) || "file").slice(0, 4)
      )}
    </span>
  );
}
