/**
 * Small original test documents with known answers. They contain no customer
 * data. Build them with the site so a sample never needs a third party.
 */
import { mkdir, writeFile } from "node:fs/promises";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { zipSync, gzipSync } from "fflate";
import { Document, HeadingLevel, Packer, Paragraph } from "docx";
import sharp from "sharp";
import XLSX from "xlsx";
import QRCode from "qrcode";

const dir = "public/samples/v1";
await mkdir(dir, {recursive:true});
const save = (name, bytes) => writeFile(dir + "/" + name, bytes);
const date = new Date("2026-01-01T00:00:00Z");
const rows = [
  ["Code", "Item", "Units", "Amount"],
  ["0012", "Posters", 4, 48],
  ["0024", "Sketchbooks", 3, 27],
  ["0036", "Labels", 5, 15],
  ["0048", "Print credit", 1, -5],
];
const csv = rows.map(row => row.join(",")).join("\r\n") + "\r\n";
const extra = "Code,Item,Units,Amount\r\n0060,Envelopes,6,12\r\n0072,Stamps,6,6\r\n";
await save("print.csv", csv);
await save("mail.csv", extra);
await save("print.csv.gz", gzipSync(Buffer.from(csv), {mtime:0}));
const files = {"print.csv":Buffer.from(csv),"mail.csv":Buffer.from(extra)};
await save("orders.zip", zipSync(files, {mtime:date}));
// A tiny POSIX tar with two ordinary files, fixed metadata and block padding.
function record(name, data) {
  const header = Buffer.alloc(512);
  header.write(name);
  header.write("0000644\0",100); header.write("0000000\0",108); header.write("0000000\0",116);
  header.write(data.length.toString(8).padStart(11,"0")+"\0",124);
  header.write("00000000000\0",136);
  header.write("        0",148);
  header.write("ustar\x0000",257);
  header.write(header.reduce((s,n)=>s+n,0).toString(8).padStart(6,"0")+"\0 ",148);
  return Buffer.concat([header,data,Buffer.alloc((512-data.length%512)%512)]);
}
await save("orders.tar.gz", gzipSync(Buffer.concat([...Object.entries(files).map(([name,b])=>record(name,b)),Buffer.alloc(1024)]),{mtime:0}));

const repeat = XLSX.utils.book_new();
XLSX.utils.book_append_sheet(repeat, XLSX.utils.aoa_to_sheet([rows[0], rows[1], rows[2], rows[1]]), "Repeat check");
await save("duplicates.xlsx", XLSX.write(repeat, {type:"buffer", bookType:"xlsx", compression:true}));
for (const name of ["orders", "dispatch"]) {
  const wb = XLSX.utils.book_new();
  const ws = XLSX.utils.aoa_to_sheet(name === "orders" ? rows : [rows[0], ["0060","Envelopes",6,12],["0072","Stamps",6,6]]);
  if (name === "orders") {
    ws.C6 = {t:"s",v:"Net"};
    ws.D6 = {t:"n",v:85,f:"SUM(D2:D5)"}; ws["!ref"]="A1:D6";
  }
  XLSX.utils.book_append_sheet(wb,ws,name === "orders" ? "Print" : "Mail");
  if (name === "orders") {
    XLSX.utils.book_append_sheet(wb,XLSX.utils.aoa_to_sheet([rows[0],rows[1],rows[2],rows[1]]),"Repeat check");
  }
  await save(name+".xlsx", XLSX.write(wb,{type:"buffer",bookType:"xlsx",compression:true}));
}
await save("notes.docx",await Packer.toBuffer(new Document({
  creator:"UNFCK",title:"Print notes",sections:[{children:[
    new Paragraph({text:"Print notes", heading:HeadingLevel.HEADING_1}),
    new Paragraph("The first proof uses four inks. Check the small type on paper before printing the entire run."),
    new Paragraph({text:"Check the page dimensions.",bullet:{level:0}}),
    new Paragraph({text:"Compare the colours under daylight.",bullet:{level:0}}),
  ]}],
})));
await save("notes.rtf", "{\\rtf1\\ansi A {\\b print proof} with two lines.\\par Check the paper size.}");
await save("code.png",await QRCode.toBuffer("UNFCK sample 42",{width:480,margin:4}));

// Resolution and colour test card. No metadata, fonts, stock photos or remote sources.
function card(flip=false,alpha=false) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1440" height="960" viewBox="0 0 720 480">
  <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
  <stop stop-color="${flip?"#623989":"#023751"}"/><stop offset="1" stop-color="${flip?"#fc8d65":"#9bf0d6"}"/></linearGradient>
  <clipPath id="window"><rect x="32" y="32" width="656" height="416" rx="30"/></clipPath></defs>
  ${alpha?'':'<rect width="720" height="480" fill="#fff"/>'}
  <g clip-path="url(#window)"><rect width="720" height="480" fill="url(#sky)"/>
  <circle cx="${flip?188:521}" cy="171" r="88" fill="#ffdc73"/>
  <path d="M0 299L161 133 361 312 514 216 720 324V480H0Z" fill="#ef6050"/>
  <path d="M0 305L193 227 384 354 692 175 720 325V480H0Z" fill="#362c62"/>
  <path d="M0 338Q220 253 405 375T720 293V480H0Z" fill="#0b2037"/>
  ${Array.from({length:15},(_,i)=>'<rect x="'+(67+7*i)+'" y="388" width="'+(i%3+1)+'" height="24" fill="#fff"/>').join("")}
  ${["#fff","#fddf5f","#ff6457","#51cda5","#0676c6","#15182d"].map((color,i)=>'<rect x="'+(416+40*i)+'" y="388" width="40" height="24" fill="'+color+'"/>').join("")}</g></svg>`;
}
await save("proof.svg",card());
const raster = (flip=false,alpha=false)=>sharp(Buffer.from(card(flip,alpha)));
const photo = await raster().jpeg({quality:94}).toBuffer();
await save("proof.jpg",photo);
await save("dusk.jpg",await raster(true).jpeg().toBuffer());
await save("proof.png",await raster(false,true).png().toBuffer());
await save("proof.webp",await raster(false,true).webp().toBuffer());
await save("proof.avif",await raster().avif().toBuffer());
await save("proof.tiff",await raster().resize(720).tiff({compression:"lzw"}).toBuffer());

async function sheet(name, revised = false, form = false) {
  const pdf = await PDFDocument.create();
  pdf.setTitle("Print room / "+name); pdf.setAuthor("UNFCK"); pdf.setCreationDate(date); pdf.setModificationDate(date);
  const regular = await pdf.embedFont(StandardFonts.Helvetica);
  const bold = await pdf.embedFont(StandardFonts.HelveticaBold);
  const picture = await pdf.embedJpg(photo);
  for (const [i,heading] of ["Print order","Colour proof","Delivery notes","Final review"].entries()) {
    const page = pdf.addPage(i%2===0 ? [612,792] : [595.28,841.89]);
    const text = (s,x,y,size=12,font=regular,color=rgb(.06,.12,.18)) =>
      page.drawText(String(s),{x,y,font,size,color});
    page.drawRectangle({x:52,y:716,width:33,height:6,color:rgb(.9,.23,.15)});
    text(heading,52,662,30,bold);
    if (i===0) {
      text("Order 42 is ready for review. Amounts are in sample credits.",52,625);
      for (const [j,row] of rows.entries()) {
        for (const [k,v] of row.entries()) text(v,[52,165,355,460][k],565-j*26,12,j===0?bold:regular);
      }
      text("The last entry is a refund. Keep its minus sign.",52,390);
    } else if (i===1) {
      text("Inspect the edge of the sun and the thin bars at the bottom.",52,625);
      page.drawImage(picture,{x:50,y:264,width:488,height:488*2/3});
    } else if (i===2) {
      text(revised?"Send the proofs to studio B on Thursday.":"Send the proofs to studio A on Tuesday.",52,625);
      text("1. Match the order number to the label.",52,590);
      text("2. Place the proof on top of the order.",52,566);
    } else {
      text("Compare the first and last sheets before binding the set.",52,620);
      if (form) {
        const field=pdf.getForm().createTextField("Review");
        field.addToPage(page,{x:52,y:500,width:200,height:30});
        field.setText("Checked");
      }
    }
  }
  await save(name+".pdf",await pdf.save());
}
await sheet("order"); await sheet("revision",true); await sheet("review",false,true);

// Low-amplitude mono test signal with a short stretch of silence at each end.
const hz=16000, n=hz*6;
const sound=Buffer.alloc(44+n*2);
sound.write("RIFF"); sound.writeUInt32LE(36+n*2,4); sound.write("WAVEfmt ",8);
sound.writeUInt32LE(16,16); sound.writeUInt16LE(1,20); sound.writeUInt16LE(1,22);
sound.writeUInt32LE(hz,24); sound.writeUInt32LE(hz*2,28); sound.writeUInt16LE(2,32);
sound.writeUInt16LE(16,34); sound.write("data",36); sound.writeUInt32LE(n*2,40);
for(let i=0;i<n;i++) {
  const t=i/hz, env=Math.max(0,Math.min(1,(t-.25)*20,(5.75-t)*20));
  sound.writeInt16LE(Math.round(3400*env*Math.sin(2*Math.PI*(220*t+30*t*t))),44+2*i);
}
await save("sweep.wav",sound);
