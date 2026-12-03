import { strToU8, zipSync } from "fflate";
import { docxFile, textFile } from "../fixtures";
import { err, fn, has, type Suite } from "../types";

const pdfPages = async (b: Blob) => {
  const { PDFDocument } = await import("pdf-lib");
  return (await PDFDocument.load(await b.arrayBuffer())).getPageCount();
};
const out = (o: { files?: { name: string; blob: Blob }[] }) => o.files?.[0];
const LONG_MD = Array.from({ length: 80 }, (_, k) => `## Section ${k + 1}\n\nParagraph ${k + 1} with **bold** text and enough words to take up some space on the page.\n`).join("\n");

const epub = () => {
  const z = zipSync({
    mimetype: strToU8("application/epub+zip"),
    "META-INF/container.xml": strToU8(`<?xml version="1.0"?><container xmlns="urn:oasis:names:tc:opendocument:xmlns:container" version="1.0"><rootfiles><rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml"/></rootfiles></container>`),
    "OEBPS/content.opf": strToU8(`<?xml version="1.0"?><package xmlns="http://www.idpf.org/2007/opf" version="3.0"><metadata xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:title>Test Book</dc:title><dc:creator>A. Writer</dc:creator></metadata><manifest><item id="c1" href="c1.xhtml" media-type="application/xhtml+xml"/><item id="c2" href="c2.xhtml" media-type="application/xhtml+xml"/></manifest><spine><itemref idref="c2"/><itemref idref="c1"/></spine></package>`),
    "OEBPS/c1.xhtml": strToU8(`<html xmlns="http://www.w3.org/1999/xhtml"><body><h2>Second</h2><p>Later text.</p></body></html>`),
    "OEBPS/c2.xhtml": strToU8(`<html xmlns="http://www.w3.org/1999/xhtml"><body><h2>First</h2><p>Opening line.</p></body></html>`),
  });
  return new File([z as BlobPart], "book.epub", { type: "application/epub+zip" });
};
const odt = () => new File([zipSync({ mimetype: strToU8("application/vnd.oasis.opendocument.text"), "content.xml": strToU8(`<?xml version="1.0"?><office:document-content xmlns:office="urn:oasis:names:tc:opendocument:xmlns:office:1.0" xmlns:text="urn:oasis:names:tc:opendocument:xmlns:text:1.0"><office:body><office:text><text:h>Heading</text:h><text:p>Hello<text:s text:c="3"/>world</text:p></office:text></office:body></office:document-content>`) }) as BlobPart], "doc.odt", { type: "application/vnd.oasis.opendocument.text" });
const pptx = () => new File([zipSync({ "[Content_Types].xml": strToU8("<Types/>"), "ppt/slides/slide1.xml": strToU8(`<p:sld xmlns:p="p" xmlns:a="a"><a:p><a:r><a:t>Hello</a:t></a:r><a:r><a:t> deck</a:t></a:r></a:p></p:sld>`), "ppt/slides/slide2.xml": strToU8(`<p:sld xmlns:p="p" xmlns:a="a"><a:p><a:r><a:t>Second slide</a:t></a:r></a:p></p:sld>`) }) as BlobPart], "deck.pptx");

export const suite: Suite = {
  "docx-to-pdf": [fn("one-page PDF", async () => ({ files: [await docxFile()] }), async (o) => ((await pdfPages(out(o)!.blob)) >= 1 ? undefined : "no pages"))],
  "docx-to-html": [fn("html with paragraphs", async () => ({ files: [await docxFile()] }), (o) => (/<p>|<h1>/.test(o.html ?? "") ? undefined : (o.html ?? "").slice(0, 100)))],
  "docx-to-text": [fn("text extracted", async () => ({ files: [await docxFile()] }), (o) => ((o.text ?? "").trim().length > 0 ? undefined : "empty"))],
  "docx-to-markdown": [fn("markdown", async () => ({ files: [await docxFile()] }), (o) => ((o.text ?? "").trim().length > 0 ? undefined : "empty"))],
  "markdown-to-html": [
    has("# Hi\n\n**bold**", "<h1>Hi</h1>", { full: false }),
    has("| a | b |\n|---|---|\n| 1 | 2 |", "<table>", { full: false }, "gfm table"),
    has("<script>alert(1)</script>\n\nok", /^(?![\s\S]*<script)/, { full: false }, "scripts stripped"),
    has("# T", "<!doctype html>", { full: true }, "full page"),
  ],
  "markdown-to-pdf": [
    fn("short doc = 1 page", { text: "# Title\n\nHello." }, async (o) => ((await pdfPages(out(o)!.blob)) === 1 ? undefined : "pages != 1")),
    fn("long doc paginates", { text: LONG_MD }, async (o) => ((await pdfPages(out(o)!.blob)) >= 3 ? undefined : `pages ${await pdfPages(out(o)!.blob)}`)),
  ],
  "markdown-to-docx": [
    fn("valid docx with heading style", { text: "# Title\n\n- a\n- b\n\n| x | y |\n|---|---|\n| 1 | 2 |" }, async (o) => {
      const { unzipSync } = await import("fflate");
      const z = unzipSync(new Uint8Array(await out(o)!.blob.arrayBuffer()));
      const doc = new TextDecoder().decode(z["word/document.xml"]);
      return /Heading1/.test(doc) && /<w:tbl>/.test(doc) && /<w:numPr>/.test(doc) ? undefined : "missing heading/table/list";
    }),
  ],
  "html-to-markdown": [has("<h2>Sub</h2><p>A <em>b</em></p>", "## Sub"), has("<table><tr><th>a</th></tr><tr><td>1</td></tr></table>", "| a |", undefined, "table")],
  "html-to-pdf": [fn("pdf", { text: "<h1>Hello</h1><p>World</p>" }, async (o) => ((await pdfPages(out(o)!.blob)) === 1 ? undefined : "pages"))],
  "rtf-to-text": [
    fn("rtf parsed", { files: [textFile("{\\rtf1\\ansi{\\fonttbl{\\f0 Arial;}}\\f0 Hello \\b bold\\b0\\par Caf\\'e9 \\u8212? done}", "a.rtf", "application/rtf")] }, (o) => (o.text === "Hello bold\nCaf\u00e9 \u2014 done\n" ? undefined : JSON.stringify(o.text))),
    err({ files: [textFile("not rtf", "b.rtf", "application/rtf")] }),
  ],
  "epub-to-text": [fn("spine order + metadata", () => ({ files: [epub()] }), (o) => {
    const t = o.text ?? "";
    return t.indexOf("Opening line") < t.indexOf("Later text") && /Test Book/.test(t) && /A\. Writer/.test(t) ? undefined : t.slice(0, 120);
  })],
  "odt-to-text": [fn("odt parsed", () => ({ files: [odt()] }), (o) => (o.text === "# Heading\nHello   world\n" ? undefined : JSON.stringify(o.text)))],
  "pptx-to-text": [fn("slides in order", () => ({ files: [pptx()] }), (o) => (/Slide 1 ---\nHello deck[\s\S]*Slide 2 ---\nSecond slide/.test(o.text ?? "") ? undefined : o.text))],
};
