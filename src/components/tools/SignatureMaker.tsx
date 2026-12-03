"use client";

import { useState } from "react";
import { SignaturePad, type Sig } from "@/components/studio/pdf/SignaturePad";
import "@/components/studio/studio.css";
import { download, Note, Panel, Range, Row } from "./kit";

/** Draw, type or upload a signature and download it as a transparent PNG. */
export default function SignatureMaker() {
  const [open, setOpen] = useState(true);
  const [sig, setSig] = useState<Sig | null>(null);
  const [scale, setScale] = useState(1);
  const [bg, setBg] = useState<"none" | "white">("none");

  const save = async () => {
    if (!sig) return;
    const img = new Image();
    img.src = sig.url;
    await img.decode();
    const c = document.createElement("canvas");
    c.width = Math.round(img.width * scale);
    c.height = Math.round(img.height * scale);
    const x = c.getContext("2d")!;
    if (bg === "white") {
      x.fillStyle = "#fff";
      x.fillRect(0, 0, c.width, c.height);
    }
    x.imageSmoothingQuality = "high";
    x.drawImage(img, 0, 0, c.width, c.height);
    c.toBlob((b) => b && download(b, "signature.png"), "image/png");
  };

  return (
    <div className="ic">
      <Panel label="Signature">
        {sig ? (
          <>
            <div className="sm-preview" data-bg={bg}>
              <img src={sig.url} alt="Your signature" />
            </div>
            <Row>
              <label className="kb-cap">
                <input type="checkbox" checked={bg === "white"} onChange={(e) => setBg(e.target.checked ? "white" : "none")} /> White background (otherwise transparent)
              </label>
              <Range label="Size" value={scale} min={0.5} max={3} step={0.25} onChange={setScale} fmt={(v) => `${Math.round(sig.w * v)}×${Math.round(sig.h * v)} px`} />
            </Row>
            <Row>
              <button type="button" className="btn btn--primary" onClick={save}>
                Download PNG
              </button>
              <button type="button" className="btn btn--ghost" onClick={() => setOpen(true)}>
                Make another
              </button>
              <a className="btn btn--ghost" href="/tools/pdf-editor">
                Sign a PDF with it →
              </a>
            </Row>
          </>
        ) : (
          <button type="button" className="btn btn--primary" onClick={() => setOpen(true)}>
            Create a signature
          </button>
        )}
        <Note>A transparent PNG drops cleanly onto documents in Word, Google Docs, Pages or a PDF editor. Your signature is created and kept on this device only.</Note>
      </Panel>
      {open && (
        <SignaturePad
          onClose={() => setOpen(false)}
          onDone={(s) => {
            setSig(s);
            setOpen(false);
          }}
        />
      )}
    </div>
  );
}
