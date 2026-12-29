/** These checks use the bundled public/samples/v1 files.
 * PDF to Word and PDF to Excel have longer exercises in guides/office. */
export const SAMPLE_EXERCISES: Record<string, [title: string, check: string]> = {
  "3gp-to-mp4": [
    "Keep a small frame at its original size",
    "Use Keep original on the 320 × 240 sample. A correct conversion leaves the two digits square and the moving marker fully visible. Selecting a larger display size cannot recover detail missing from an old phone recording.",
  ],
  "add-audio-to-video": [
    "Which stream determines the end?",
    "The sample pairs a 1.5-second counter with a longer WAV sweep. Leave Stop at the shorter of the two on. The result should end near the last numbered frame. Check for an AAC track in Video Info.",
  ],
  "avi-to-mp4": [
    "Tell the video codec apart from the extension",
    "The sample AVI uses MPEG-4 Part 2 video and MP3 audio. The MP4 download should list H.264 and AAC. Look at the moving bar near the bottom too. It should travel from left to right without stretching the digits.",
  ],
  "crop-video": [
    "What a square crop takes away",
    "Choose a square crop for the 320 × 240 sample. The result should be 240 × 240. A centered crop removes 40 pixels on either side. The numbers stay visible but the marker briefly disappears near the edges.",
  ],
  "flv-to-mp4": [
    "Check the beginning and end of an FLV recording",
    "Convert the small FLV. The first half-second has an orange marker and the last half-second has a purple one. Check both ends of the MP4 and confirm that a soundtrack remains. Old recordings sometimes open but end early.",
  ],
  "m4v-to-mp4": [
    "Test a file you can already play",
    "Convert the unprotected M4V sample and compare its 320 × 240 frame with the result. If the sample works and a purchased video fails, check whether the source plays outside its original app and whether it is protected.",
  ],
  "mkv-to-mp4": [
    "Check the tracks you need",
    "Convert the Matroska counter and inspect the MP4. The sample has one video stream and one audio stream. If your own MKV includes more languages or subtitles, check the downloaded tracks before discarding the original.",
  ],
  "mov-to-mp4": [
    "What changes when the MOV already contains H.264?",
    "The QuickTime sample contains H.264 video and AAC audio. Convert it and check the MP4 in Video Info. Both codec names should remain the same even though the container changed. The file sizes can differ because this tool encodes a fresh copy.",
  ],
  "mp4-to-mov": [
    "Will an editor accept this MOV?",
    "The sample MP4 becomes a QuickTime file with H.264 video and AAC audio. Check those track names before sending it to an editor who requested ProRes. The MOV extension alone cannot tell you which codec is inside.",
  ],
  "mp4-to-webm": [
    "Check a WebM before embedding it",
    "Make a WebM from the MP4. The source uses H.264 and AAC. The new file should report VP8 and Vorbis and keep the 4:3 picture. Try it in the browser where you plan to embed the video.",
  ],
  "mute-video": [
    "Check that the soundtrack is gone",
    "The counter carries a quiet test tone. Run Mute and inspect the download in Video Info. The 320 × 240 picture should remain and the audio track should be absent. This check works even with your speakers muted.",
  ],
  "reverse-video": [
    "Confirm the video actually runs backwards",
    "In the original, the marker starts orange on the left and ends purple on the right. The reversed clip should begin with 45, move left and finish on 01. Its length should stay close to 1.5 seconds.",
  ],
  "rotate-video": [
    "Check which edge moves to the left",
    "Choose a 90° clockwise turn. The 320 × 240 frame becomes 240 × 320. The narrow track from the bottom of the sample should appear on the left, with the marker travelling down.",
  ],
  "video-compressor": [
    "Why a tiny clip can get bigger",
    "Run the 45-frame counter at Balanced quality, then try the smallest setting. Compare the two byte counts. With only 1.5 seconds of simple shapes, audio and container overhead can outweigh any savings. For an upload limit, compare the actual download size with the limit.",
  ],
  "video-converter": [
    "Check the container and the tracks",
    "Convert the counter to MP4 and then to WebM. Use Video Info on each download. Look for H.264 with AAC in the MP4 and VP8 with Vorbis in the WebM. The frame size should stay at 320 × 240.",
  ],
  "video-info": [
    "Read the tracks of a known file",
    "The WebM sample holds 45 numbered frames at 30 frames per second. Look for a 320 × 240 picture, VP8 video and Opus audio. The reported duration can be slightly longer than 1.5 seconds because the audio has extra padding.",
  ],
  "video-merger": [
    "Find the join between two counters",
    "The two files contain the same short counter in different containers. Join them and watch for 45 changing back to 01 around the midpoint. A roughly three-second result with two complete passes confirms both clips made it in.",
  ],
  "video-resizer": [
    "Resize a 4:3 picture without stretching it",
    "Use the custom size and enter 160 for the width. Leave height at zero so the tool calculates it. The download should be 160 × 120, exactly half the original width and height.",
  ],
  "video-speed-changer": [
    "How long should a 2× clip last?",
    "The counter takes about 1.5 seconds to move from 01 to 45. At double speed the same motion should finish in roughly three quarters of a second. Check the duration as well as the player speed setting.",
  ],
  "video-to-frames": [
    "Use the counter as a sampling check",
    "Set the extraction rate to two images per second. The 1.5-second sample should produce about three images in the ZIP. Compare the frame numbers. Consecutive images should be roughly fifteen original frames apart.",
  ],
  "video-to-gif": [
    "Spot the frames that disappear",
    "The original counter runs at 30 frames per second. Try a one-second GIF at 10 fps and a width of 160 pixels. Expect a 160 × 120 image with gaps between the numbers. A lower frame rate drops intermediate pictures.",
  ],
  "video-to-mp3": [
    "Check for audio before choosing a bitrate",
    "The sample soundtrack is a single low-volume test tone. Convert to MP3 and open the result in Audio Info. The duration should be close to 1.5 seconds. Raising the bitrate cannot add missing channels to the original.",
  ],
  "video-trimmer": [
    "Cut out the middle fifteen frames",
    "Choose precise mode. Enter 0.5 seconds for the start and 1 second for the end. Look for the teal marker on frames 16 through 30. The orange opening and purple ending make an early or late cut easy to spot.",
  ],
  "webm-to-mp4": [
    "Check for a silent conversion",
    "The sample uses VP8 video and an Opus audio track with a quiet test tone. After conversion, use Video Info to look for H.264 and AAC. A visible counter alone would only confirm that the picture survived.",
  ],
  "wmv-to-mp4": [
    "Check a Windows Media soundtrack",
    "The sample pairs WMV2 video with Windows Media Audio. Convert it and check the audio codec in the new file. It should read AAC. Use the numbered frames to check that the last purple marker is still visible.",
  ],
  "add-blank-pages-to-pdf": [
    "Make room for a handwritten note",
    "The sample print order ends with “Final review” on page 4. Add one blank at the end and check for five pages. For duplex printing, try adding the blank after page 1 instead. The colour proof now starts on page 3, on the front of the next sheet.",
  ],
  "add-page-numbers-to-pdf": [
    "Number an order with a cover sheet",
    "Use the sample to put numbers along the bottom centre. The first run should number all four pages. On the next run, skip the first page and start at 1. Look for a clean cover and a 1 on the colour proof. Check both widths of paper before printing.",
  ],
  "add-text-to-pdf": [
    "Check the same position on two paper sizes",
    "Select pages 1–2 in the sample to place the word “PROOF” in a clear area. Page 1 is Letter and page 2 is A4. Compare the distance to the nearest line on both pages. Reposition the label if it touches either heading.",
  ],
  "add-watermark-to-pdf": [
    "Test a watermark over type and artwork",
    "Try “DRAFT” on the sample order. Check whether the minus sign on the print credit is easy to read on page 1. On page 2, look at the same watermark over the darkest part of the landscape. These are different tests of the opacity.",
  ],
  "app-icon-generator": [
    "Try a wide image in a square slot",
    "The sample mountain scene is wider than it is tall. Inspect the edges of the smallest icon in the download. A centred subject should remain clear even when the thin white test lines are too small to see. Use a simpler square design for the finished icon.",
  ],
  "audio-converter": [
    "Compare a six-second test signal",
    "The WAV sample contains one channel at 16,000 samples per second. Export it at the original rate, then inspect the result in Audio Info. Compare duration and channel count before looking at the size. A higher output sample rate cannot add detail missing from the input.",
  ],
  "audio-cutter": [
    "Keep the middle of a rising tone",
    "Set the start to 0:01 and the end to 0:04. The six-second sample becomes a three-second clip. Play the start and end at low volume. A small fade at each edge can soften a cut that crosses the tone mid-cycle.",
  ],
  "audio-fade": [
    "Hear the fade apart from the silence",
    "The signal is quiet for a quarter second at each end. Try a one-second fade in and a two-second fade out. The volume should rise briefly and fall more slowly, while the total duration remains six seconds.",
  ],
  "audio-info": [
    "Account for the sample’s file size",
    "The bundled WAV holds six seconds at 16,000 samples per second, one channel and two bytes per sample. That gives 192,000 bytes of audio. The additional 44 bytes in the file hold the WAV header. The peak is around −19.7 dBFS.",
  ],
  "audio-joiner": [
    "Find the join at six seconds",
    "Join the two copies of the test sweep in order. With no gap the result lasts twelve seconds. Each copy rises in pitch, then the second starts low again. A one-second gap moves the total to thirteen seconds. Fades change the levels at the join and leave the length alone.",
  ],
  "audio-normalizer": [
    "Compare a target with the input peak",
    "The sample peaks around −19.7 dBFS. A target of −1 dBFS implies roughly 18.7 dB of gain before encoding. Start playback at low volume. Check the final peak with Audio Info because encoding can change it slightly.",
  ],
  "audio-speed-changer": [
    "Check 1.25× with a stopwatch",
    "The sample lasts six seconds. Divide six by 1.25 to get 4.8 seconds at the default speed. Listen for the higher pitch as well as the shorter duration. At 0.5× the same file lasts twelve seconds and sounds lower.",
  ],
  "avif-compressor": [
    "Compare one source at two quality levels",
    "The example starts as an AVIF. Recompress it twice at different quality levels from that same original. Compare the sky for visible steps, check the six colour patches for smudged edges and read the change in file size.",
  ],
  "avif-to-jpg": [
    "Inspect a second round of compression",
    "The sample AVIF has a sharp circular sun against a smooth sky. Check the JPEG for a light outline or blocks around that circle. Increase quality and compare the extra bytes with the visible change.",
  ],
  "avif-to-png": [
    "Check the result at actual size",
    "The sample AVIF is 1,440 by 960 pixels. The exported PNG should keep those dimensions. Compare the colour strip at full size. A larger PNG does not mean more source detail was recovered.",
  ],
  "avif-to-webp": [
    "Make a WebP fallback from a compact AVIF",
    "Use the sample and record both download sizes. Check the red mountain and blue sky in the WebP. If the copy is larger, it may still be worthwhile when the receiving software accepts only WebP.",
  ],
  "change-pdf-page-size": [
    "Turn a mixed print job into four A4 pages",
    "Try the sample with A4 selected. Pages 1 and 3 start as US Letter, 215.9 × 279.4 mm. Pages 2 and 4 are already A4, 210 × 297 mm. Open the download in PDF Page Size Checker. All four should now report A4. On page 1, fitting 215.9 mm into 210 mm scales the artwork to about 97.3% and leaves space above and below it.",
  ],
  "color-blindness-simulator": [
    "Check labels against the colour strip",
    "The sample has a six-colour strip near the bottom right. Compare two viewing modes and look at the boundaries between red, green and blue. If a key relies on colour alone, add symbols or text that still distinguish the groups.",
  ],
  "compare-pdf": [
    "Find the two changes in a delivery instruction",
    "The examples are nearly identical four-page orders. Look under Delivery notes on page 3. Studio A becomes studio B, and Tuesday becomes Thursday. There should be two added words and two removed words. A changed colour in an illustration would need a visual comparison.",
  ],
  "compress-image-to-20kb": [
    "Compare the upload limit with fine detail",
    "Start with the sample landscape and keep the 20 KB target. Check the actual file size, then look at the thin white bars near the lower left. If they merge, try a smaller crop of the subject before compressing again.",
  ],
  "compress-image-to-size": [
    "Test two limits on the same scene",
    "Try the sample at 40 KB and again at 20 KB with JPEG selected. Compare the edge of the sun, the gradient in the sky and the file dimensions. Those three checks reveal where detail was lost to meet the smaller limit.",
  ],
  "compress-pdf": [
    "What if the size barely changes?",
    "The sample is mostly text with one compressed JPEG. Compare the before and after sizes. If they match, try a PDF containing a large scan for a second test. For the print order, keeping the original text selectable can be more useful than a small reduction in bytes.",
  ],
  "crop-pdf": [
    "Check whether hidden content is still there",
    "Crop the edge of the sample order near the title. Open the result and try selecting text or extracting it with PDF to Text. A crop changes the visible area. Content outside that area can still be present, so a crop cannot safely conceal private information.",
  ],
  "csv-encoding-converter": [
    "See what adds three bytes",
    "The sample CSV is a 108-byte file containing basic Latin letters and digits. In UTF-8 with a byte order mark it takes 111 bytes. Turn that option off and compare. The extra three bytes describe the encoding and carry no extra row of data.",
  ],
  "csv-merger": [
    "Reconcile the two orders after merging",
    "Combine print.csv and mail.csv. Expect six data rows under four shared headings. Print adds up to 85 after the credit. Mail adds another 18. A sum of 103 confirms both sets of amounts came through with the right signs.",
  ],
  "delete-pdf-pages": [
    "Check the first page after a deletion",
    "Remove page 1 from the four-page order. The colour proof should become page 1, Delivery notes page 2 and Final review page 3. Check both the page count and the first heading before replacing any copy.",
  ],
  "docx-to-html": [
    "Check the outline of a Word note",
    "The sample begins with the heading Print notes and ends with two bullets. Open the HTML and check that the heading and list are separate elements. That structure lets an editor restyle the list without editing each line.",
  ],
  "docx-to-markdown": [
    "See where a heading and list go",
    "The sample note starts with a heading, then a paragraph and two bullets. In Markdown, look for a leading # before Print notes and two separate list markers below the paragraph. Compare the result with DOCX to Text.",
  ],
  "docx-to-pdf": [
    "Print a one-page checklist",
    "Run the example note with the original settings. The heading, paragraph and two bullets fit on one page. Try wider margins and check where the first sentence wraps, especially if you intend to add more items.",
  ],
  "docx-to-text": [
    "Check the last line as well as the first",
    "Look for “Print notes” at the start and “Compare the colours under daylight” at the end of the sample. All the words should be present even though the heading and bullets no longer carry Word styles.",
  ],
  "dominant-color-extractor": [
    "Compare a large region with the whole picture",
    "The dark area under the mountains covers much of the test card. The dominant swatch comes from grouping similar colours there. The average also mixes in the white border and the yellow sun, which is why it appears lighter.",
  ],
  "duplicate-file-checker": [
    "Identify the repeated file in a set of three",
    "The sample set contains two copies of print.csv and one mail.csv. Expect one group with two matching files. The different file has the same column headings as the other two, but its records differ.",
  ],
  "duplicate-pdf-pages": [
    "Prepare two copies without losing the sequence",
    "The sample has four headings. Duplicate the full set and check for eight pages. Look at the first two headings in the download to see where the second copy of each sheet landed before you print.",
  ],
  "edit-pdf-metadata": [
    "Change the document title independently of the file name",
    "Set a new title on the print order, such as “Order 42 for review”. Open the result in PDF Metadata Viewer to check the title. The visible heading on the first page still reads “Print order”.",
  ],
  "excel-sheet-extractor": [
    "Trace the two output files",
    "The sample workbook contains Print and Repeat check. You should receive one CSV for each. Open the Print CSV and compare the total with the original D6. You can keep the value in CSV, but the workbook is still needed to edit the formula.",
  ],
  "excel-sheet-merger": [
    "Check each source tab",
    "The first sample workbook has Print and Repeat check. The second has Mail. Open the downloaded workbook and check for three sheets. Find the envelopes and stamps on the mail sheet, separate from the print items.",
  ],
  "excel-sheet-viewer": [
    "Find the row below the four items",
    "Choose Print in the sample workbook and look below the credit for a Net value of 85. Switch to Repeat check. It contains two copies of the poster row and no net amount, a useful way to confirm the sheet changed.",
  ],
  "excel-sheets-to-one": [
    "Keep the source tab beside each record",
    "Stack the two sheets in orders.xlsx with the sheet-name option enabled. The print order and the repeat-check list share a header. Use the source column to tell which poster line belongs to which sheet before summing anything.",
  ],
  "excel-to-csv": [
    "Decide which worksheet to export",
    "The sample’s Print sheet ends with a net of 85, while Repeat check ends with a repeated order item. Check the last line of the downloaded CSV to confirm you chose the intended sheet.",
  ],
  "excel-to-json": [
    "Check the type of a product code",
    "In the sample workbook, the first poster code starts with two zeros. Compare its representation with the numeric quantity. If a code is converted to a number, switch off type inference and check the output again.",
  ],
  "extract-images-from-pdf": [
    "Recover the landscape on page 2",
    "The sample contains one embedded picture. Extract it and check the row of colour swatches at the bottom. The heading and sentence outside the illustration should be absent. For a picture of the full sheet, use PDF to PNG.",
  ],
  "extract-pdf-pages": [
    "Make a three-page review copy",
    "Extract pages 1–3 from the sample order. Look for the table, colour proof and delivery notes in that order. The sheet headed Final review should be absent. Count the delivered pages with PDF Page Counter.",
  ],
  "favicon-generator": [
    "Judge the smallest version first",
    "The sample includes fine white bars that are easy to see at 1,440 pixels. Look for them again on the smallest exported icon. If they disappear, compare the result with a simpler design using one bold shape and a clear outline.",
  ],
  "file-compare": [
    "Two files can share a heading and still differ",
    "The examples start with the same four column labels. Their first data lines describe different orders. Look past the heading for the first byte where the files diverge, then compare the two rows in CSV Viewer.",
  ],
  "file-compressor": [
    "Check whether bundling helped",
    "The two example CSVs occupy 170 bytes in total before packaging. There is little data to compress. If the ZIP is bigger, you can still use it to send the pair together, or keep the originals when every byte counts.",
  ],
  "file-hash-comparator": [
    "Compare files with a shared header",
    "The two examples share the line Code,Item,Units,Amount. Their rows describe different orders. Run them together to check that the comparison reflects the whole file, including the lines after that heading.",
  ],
  "file-hash-generator": [
    "Identify the file you actually checked",
    "The example print.csv is a 108-byte file with four order items. Calculate a digest, then choose a second algorithm for the same file. The reported value changes even though the document and its size are unchanged.",
  ],
  "file-type-identifier": [
    "Check the extension against the contents",
    "For the sample, expect JPEG image, the MIME type image/jpeg and a matching extension. Compare this with Image Info to see the pixel dimensions, which are independent of how the file is named.",
  ],
  "flatten-pdf-form": [
    "Check the value before and after flattening",
    "The example has one field named Review with the value Checked. Run the tool and reopen the result. The word should still be visible. PDF Form Field Viewer should no longer list an editable field named Review.",
  ],
  "gzip-compress": [
    "Why can the compressed file be larger?",
    "The example CSV has only 108 bytes. A gzip file also stores a header and a trailer, and this export includes the file name. Compare the two sizes before deciding whether a second file is worth keeping.",
  ],
  "gzip-decompress": [
    "Check a round trip with a known CSV",
    "The test archive expands to print.csv. The original has 108 bytes, a header and four data lines. The last row is the print credit of −5. If you open the CSV in a spreadsheet, import the Code column as text.",
  ],
  "hex-viewer": [
    "Read a CSV header as bytes",
    "Start at offset 0 of the sample. The first four bytes are 43 6F 64 65 in hex. The text column reads Code. The comma that begins the next field is 2C. Look for 0D 0A at the end of the heading.",
  ],
  "image-aspect-ratio-converter": [
    "Turn a 3:2 picture into a square",
    "Choose 1:1 for the sample. A 1,440 × 960 image needs 480 extra vertical pixels to become a 1,440-pixel square without losing width. With centred placement, that leaves 240 pixels above and below.",
  ],
  "image-background-color": [
    "Distinguish transparent pixels from white paint",
    "The example PNG has transparent space around the rounded scene. Choose a bright background. The corners should pick up that colour while the white lines within the artwork stay white.",
  ],
  "image-black-and-white": [
    "Find a threshold that keeps thin detail",
    "Move the threshold on the sample and watch the sun against the sky. Then check the bars at the bottom left. The best setting for isolating a broad shape may erase a narrow mark. Compare both areas before saving.",
  ],
  "image-blur": [
    "Use the line pattern to judge blur",
    "Start with the lower-left bars of the sample in view. Increase the radius until neighbouring lines blend. Now compare the sun, a much larger shape. Its edge can stay recognizable long after the small detail disappears.",
  ],
  "image-border": [
    "Make a border visible on all four sides",
    "The card already has a white margin. Choose a dark frame and a width of 20 pixels so you can see exactly where the new border begins. Check each corner and open the export in Image Info to see the final canvas dimensions.",
  ],
  "image-brightness": [
    "Protect the highlights in the test card",
    "Increase brightness and watch the light swatch beside the yellow one. As they get closer to white the boundary becomes harder to see. Lower brightness again and inspect the dark ridge in the foreground.",
  ],
  "image-collage-maker": [
    "Fit two scenes into one row",
    "Select the two samples and set the column count to two. Compare the fit options by looking at the suns near opposite sides. Set the gap to zero for a continuous strip, then add space to separate the panels.",
  ],
  "image-color-palette-extractor": [
    "See which accents survive a short palette",
    "Extract three colours from the test card. Increase the count and look for the small yellow sun and red ridge. The broad dark area and sky occupy more pixels than the bright accent strip.",
  ],
  "image-compressor": [
    "Look for three different kinds of damage",
    "With the sample loaded, inspect the smooth sky for bands, the thin bars for blur and the sun for a halo. Keep width fixed while changing quality, then repeat with a smaller width to separate resizing from compression.",
  ],
  "image-contact-sheet": [
    "Check the thumbnail sequence",
    "The two sample pictures have similar mountains but different skies. Generate a sheet with two columns. Use the position of the sun and the colour of the sky to tell the two files apart at thumbnail size.",
  ],
  "image-contrast": [
    "Keep the two dark ridges separate",
    "Increase contrast on the sample. Watch the boundary between the purple ridge and the darker foreground. Back off if they merge, then check that you can still distinguish the lightest two swatches.",
  ],
  "image-converter": [
    "Pick a format for a specific edge",
    "Convert the landscape to PNG and JPEG in separate runs. Compare the saved sizes and the narrow bars at the bottom left. Because the starting image is a JPEG, a PNG can preserve the current pixels but cannot reconstruct the original drawing.",
  ],
  "image-cropper": [
    "Check the cost of a wide crop",
    "The test card measures 1,440 × 960 pixels. A full-width 16:9 crop is 1,440 × 810. Centring removes 75 pixels from the top and 75 from the bottom. Check the colour strip near the lower edge before saving.",
  ],
  "image-flipper": [
    "Verify the axis with an asymmetric picture",
    "Select a horizontal flip. The sun moves from the right half of the sample to the left, and the white bars move to the lower right. A vertical flip keeps the sun on the same side and moves the bars toward the top.",
  ],
  "image-grayscale": [
    "Compare brightness without colour",
    "The test strip includes yellow, red, green and blue patches. After conversion, compare the boundaries between the middle patches. This is a quick way to see whether colour-coded chart categories would still be readable in grey.",
  ],
  "image-hue": [
    "Compare neutral areas with saturated colours",
    "Change the hue of the sample and watch the sun and red mountains. The white bars have very little colour to rotate. Compare them with the shaded sky to see the difference between changing hue and adjusting brightness.",
  ],
  "image-info": [
    "Recalculate the megapixel count",
    "The sample has 1,440 columns and 960 rows of pixels. Multiplying gives 1,382,400 pixels, or about 1.38 megapixels. Dividing both dimensions by 480 gives the simpler aspect ratio 3:2. Neither calculation needs a DPI value.",
  ],
  "image-invert": [
    "Predict what happens to the white marks",
    "The original has a white border and white stripes above a dark foreground. After inversion those bright areas become dark and the foreground becomes light. Check that the sun keeps its position while changing colour.",
  ],
  "image-joiner": [
    "Predict the joined dimensions",
    "Both samples measure 1,440 by 960. Stack them vertically with zero gap to get 1,440 × 1,920 pixels. Side by side at original size, the pair instead occupies 2,880 × 960 pixels. Verify the download with Image Info.",
  ],
  "image-padding": [
    "Calculate how much room a margin adds",
    "Set padding to 40 pixels on the 1,440 × 960 sample. Forty on the left and forty on the right add 80 to the width. The same addition to the height gives 1,520 × 1,040 pixels.",
  ],
  "image-pixelator": [
    "Choose a block size with a visible reference",
    "Try a 12-pixel block on the test card. Each block is wider than the narrowest white stripe, so the small bars begin to blend. Cut the size in half and see which details return.",
  ],
  "image-resizer": [
    "Check the aspect lock with mental arithmetic",
    "Choose 1,200 pixels for the width of the 1,440 × 960 sample. The scale is five sixths. With proportions locked, 960 × 5 ÷ 6 gives an 800-pixel height. Compare the downloaded dimensions with Image Info.",
  ],
  "image-rotator": [
    "Check a quarter-turn without stretching",
    "Rotate the wide test picture by 90°. A 1,440 × 960 original should become 960 × 1,440. The sun stays round. If a layout still needs a wide image, change the canvas after rotating it.",
  ],
  "image-rounded-corners": [
    "Compare the inner and outer corners",
    "The sample already has rounded artwork inside a white rectangular border. Set a generous radius and inspect the outside edge on a coloured background. Only the newly transparent corners should reveal the background.",
  ],
  "image-saturation": [
    "Follow the colours down to grey",
    "Lower saturation while looking at the strip under the landscape. The coloured blocks lose intensity while the white marks remain neutral. Raise it again and check whether neighbouring colours still look distinct.",
  ],
  "image-sepia": [
    "Use the white bars as a reference",
    "The sample starts with a cool blue sky and a warm yellow sun. Apply sepia and compare the two large areas. Check the white bars against the dark foreground to see whether the remaining brightness contrast suits the image.",
  ],
  "image-sequence-to-gif": [
    "Check the interval between two frames",
    "Use the two landscape samples with a 500 ms delay per frame. One complete cycle takes about one second. Watch the sun jump from right to left, then reverse the file order to change the opening frame.",
  ],
  "image-sharpen": [
    "Spot a sharpening halo",
    "Look at the line between the yellow sun and the blue sky at actual size. Increase the amount slowly. A bright or dark fringe beside the edge is a sign to compare a lower setting before exporting.",
  ],
  "image-splitter": [
    "Read the nine tile names as coordinates",
    "Split the sample into three rows and three columns. Each tile measures 480 × 320 pixels. Look for the white test bars in the bottom-left tile, r3c1, and the colour strip toward the right of row 3.",
  ],
  "image-text-overlay": [
    "Compare top and bottom placement",
    "Use the test card to compare a bar below the picture with text over it. On the picture, check the colour strip and the white bars for overlap. A separate caption bar keeps those details visible and changes the overall height.",
  ],
  "image-to-base64": [
    "Check a complete data URL",
    "Encode the QR picture in the sample. A PNG data URL begins with data:image/png;base64, followed by the encoded bytes. Decode it with Base64 to Image, then check the recovered picture with QR Code Reader.",
  ],
  "image-watermark": [
    "Check the credit over light and dark areas",
    "Apply a tiled credit on the test card. Compare its appearance over the dark foreground and the blue sky, keeping the same colour and opacity. Choose a size that leaves the sun and the sample bars easy to inspect.",
  ],
  "images-to-pdf": [
    "Make a two-page colour study",
    "Load both examples with the blue sky first and the purple sky second. In the exported PDF the sun should move from right to left as you advance a page. Reorder the files to reverse that sequence without rotating either picture.",
  ],
  "interleave-pdf": [
    "Tell an interleaved file from a merged file",
    "The two sample orders have four pages each. Interleaving should give eight pages with two order tables first and two colour proofs next. The two different delivery instructions follow on pages 5 and 6. Merge PDF would instead finish the first order before starting the next.",
  ],
  "jfif-to-jpg": [
    "See what re-encoding changes",
    "The sample is an ordinary JPEG. Use it as a control and compare the size and white stripes before and after a second JPEG export. A simple file extension change would preserve every byte. This conversion can change the picture data.",
  ],
  "jpg-compressor": [
    "Compare lettering-sized details at two qualities",
    "The card has bands of white lines of different widths on the lower left. At the first quality setting, count how many you can still distinguish. Lower quality for a second run and compare the spaces between adjacent lines.",
  ],
  "jpg-to-avif": [
    "Use the colour strip to inspect a smaller file",
    "The original landscape is a 1,440 × 960 JPEG. Look closely where the red and green swatches touch. If they bleed together, try a higher quality and compare the difference against the extra bytes.",
  ],
  "jpg-to-bmp": [
    "Predict the bitmap size",
    "The sample has 1,382,400 pixels. A 24-bit bitmap stores three bytes for each pixel. That makes 4,147,200 bytes of pixel data here, plus the header. The much smaller JPEG uses compression to represent the same dimensions.",
  ],
  "jpg-to-pdf": [
    "Check the shape of a photo page",
    "The test picture is 1,440 by 960 pixels. At the fitted page size, the page follows the same 3:2 proportions. Try a fixed paper size next and look for the extra margin where the shapes differ.",
  ],
  "jpg-to-png": [
    "Check what happens to an existing white border",
    "The sample JPEG has white pixels around rounded artwork. Converting it to PNG leaves those pixels white. If you want the area outside the artwork to disappear, run Make Background Transparent on a copy.",
  ],
  "jpg-to-webp": [
    "Compare the foreground with the sky",
    "Look at the tiny white lines in the dark foreground and the broad sky above the ridges. A quality setting can keep the thin lines apart but introduce steps in the gradient. Inspect both before choosing a smaller file.",
  ],
  "make-background-transparent": [
    "Keep white detail inside a cutout",
    "Start with the edge-connected mode on the sample. The outside white area touches the canvas edge, while the white bars sit inside the dark area. Check that the margin disappears and the bars remain. Compare with a global colour selection.",
  ],
  "md5-file-checksum": [
    "Check the original bytes of a short CSV",
    "The bundled print order uses CRLF line endings and a final newline. Saving a copy in another editor may change those bytes. Check the size against the 108-byte original before comparing with an older file manifest.",
  ],
  "merge-pdf": [
    "Verify where one order ends and the next begins",
    "Combine order.pdf and revision.pdf in that sequence. The eight-page result should show Final review on page 4, then Print order on page 5. Compare pages 3 and 7 to find the original Tuesday instruction and the revised Thursday one.",
  ],
  "mp3-cutter": [
    "Cut a two-second playback check",
    "The included WAV lets you try the cut before using your own MP3. Set the start to 0:02 and the end to 0:04, then select MP3 output. The tone should rise throughout the two-second excerpt without the silent ends of the source.",
  ],
  "open-graph-image-resizer": [
    "Preview a landscape in a wider card",
    "The example is 3:2. Choose a wide preview preset and compare cropping with fitting. Check the sun near the right edge and the bars near the bottom to see which approach keeps the information you need.",
  ],
  "pdf-form-field-viewer": [
    "Find the editable value on the review sheet",
    "The example contains a single field. Its name is Review, its type is TextField and its current value is Checked. That last word is the contents of a text box. A checkbox would have a different field type.",
  ],
  "pdf-info": [
    "Why one page size can be misleading",
    "The overview of the four-page order reports a Letter-sized first sheet. Open the same sample in PDF Page Size Checker to see why that first measurement cannot describe the full print job. Pages 2 and 4 are narrower and taller.",
  ],
  "pdf-metadata-viewer": [
    "Separate the cover heading from the title property",
    "Open the sample and compare its title property, “Print room / order”, with the words “Print order” at the top of the first sheet. The author property reads UNFCK. Editing those fields leaves the page artwork alone.",
  ],
  "pdf-n-up": [
    "Fit a four-page proof onto two sheets",
    "Leave the sample at two pages per sheet. The first sheet should pair the order table with the colour proof. The second should pair Delivery notes with Final review. Zoom in on the table before deciding whether the smaller type will work on paper.",
  ],
  "pdf-page-counter": [
    "Count a small print run",
    "Both sample files contain four pages. The combined count is eight. If you print each file separately and double-sided, that is two sheets per file, or four physical sheets in all. A page count measures sides.",
  ],
  "pdf-page-size-checker": [
    "Spot the two different sheet sizes",
    "The sample alternates US Letter and A4. Rows 1 and 3 show 215.9 × 279.4 mm. Rows 2 and 4 show 210 × 297 mm. The orientation is portrait in all four rows, so a rotation alone cannot make the sizes agree.",
  ],
  "pdf-to-black-and-white": [
    "Check the smallest marks after thresholding",
    "Open the output at the first page and inspect the minus sign next to the credit. Then look at the smooth sky on page 2. To preserve intermediate shades in the sky, compare the same sample in PDF to Grayscale.",
  ],
  "pdf-to-grayscale": [
    "Check two colours that print at similar brightness",
    "Compare the six swatches at the bottom of the sample landscape before and after conversion. Adjacent colours can become similar greys. If a chart depends on those differences, add labels or patterns in the original before converting.",
  ],
  "pdf-to-html": [
    "What does an HTML export keep?",
    "The sample has four pages and a picture on the second. Search the exported HTML for “Delivery notes”. The text should be there even though the original paper layout and the picture are absent. Use PDF to Word if you need editable content with pictures.",
  ],
  "pdf-to-jpg": [
    "Preview the order as four separate images",
    "Use the default resolution and check for four JPGs. Open the first at full size to inspect the refund and the second to inspect the gradient. A slide thumbnail may look crisp even when the letters are too blurry to print.",
  ],
  "pdf-to-markdown": [
    "Check the reading order in a text editor",
    "Open the Markdown from the sample and search for “Delivery notes”. The two numbered instructions should follow the delivery sentence. For the aligned figures at the start, compare the result with PDF to Excel before reusing them as a table.",
  ],
  "pdf-to-png": [
    "Check sharpness on a single page",
    "Export the sample, then open the image of page 1 at actual size and check item code 0012. Increase the resolution for a second run and compare the size of the PNG against the detail you gained.",
  ],
  "pdf-to-text": [
    "Check which parts of an order are searchable",
    "Search the result for the three strings “0012”, “Print credit” and “Tuesday”. They come from the table and delivery notes. The graphic on page 2 contains no text for the extractor to read.",
  ],
  "pdf-to-webp": [
    "Make a preview set for a web page",
    "The sample returns one WebP for each of its four pages. Compare the table on page 1 with the same sheet in PDF to PNG. Look at the thin strokes at the intended display size before choosing the smaller version.",
  ],
  "png-compressor": [
    "Compare a gradient with flat colours",
    "Try reducing the sample palette from 256 colours to 64. Compare the smooth sky with the six solid colour patches. A small palette can handle a strip of solid colours yet show visible bands in the sky.",
  ],
  "png-to-avif": [
    "Test the transparent corners",
    "Run the transparent PNG example and view the AVIF on a contrasting background. Check the curved edge near the sky as well as the solid white stripes. The stripes belong to the picture and should remain visible.",
  ],
  "png-to-bmp": [
    "Check how transparency is filled",
    "The sample has a transparent margin and solid white detail. This 24-bit BMP export fills the transparent parts with white. Use a background colour tool first if the receiving display needs a different border.",
  ],
  "png-to-ico": [
    "Test a wide picture at icon scale",
    "Start with the example PNG and include the smallest icon size. Compare the broad mountain shape with the thin test bars. Details that rely on a few source pixels often disappear at icon scale. Try a square crop for a second run.",
  ],
  "png-to-jpg": [
    "See exactly which pixels turn white",
    "The rounded landscape in the sample PNG has transparent corners. The JPG fills those corners with white. To use a dark backing, set a background colour on the PNG first and convert that result.",
  ],
  "png-to-pdf": [
    "Check a transparent margin on paper",
    "The sample PNG has transparent space around the landscape. Open the PDF in a viewer with a white page and check where the coloured artwork begins. Choose a fixed margin when you need an exact amount of extra paper around it.",
  ],
  "png-to-webp": [
    "Check both the inside and the edge of a cutout",
    "Look at the outside corners of the example after conversion. Then compare the solid white bars inside the picture. The corners test transparency, while the bars reveal how much fine detail survived compression.",
  ],
  "profile-picture-cropper": [
    "Use the circle as a safe-area check",
    "Crop the sample to a square first and locate the sun near the right. Now preview a circle. Content close to the corners can disappear even though it fits inside the square. Move important details toward the centre in your source picture.",
  ],
  "qr-code-reader": [
    "Test the reader without opening a link",
    "Run the supplied picture. It contains 15 characters of plain text, including the two spaces in “UNFCK sample 42”. This example should show Text as the content type. There is no destination to visit.",
  ],
  "remove-hum-from-audio": [
    "Use a clean reference before filtering a recording",
    "The sample is a rising tone with no deliberate mains hum. Listen to it before and after the filter at the same low volume. A large audible change would be a reason to check the settings before using them on a spoken recording.",
  ],
  "remove-silence-from-audio": [
    "Check the amount trimmed at each end",
    "The six-second sample starts and finishes with about a quarter second of silence. At the default threshold, the test export lasts about 5.6 seconds. A little space remains around the sound to protect the quiet edges.",
  ],
  "reorder-pdf-pages": [
    "Move the delivery instructions to the front",
    "Use the sample order 3, 1, 2, 4. The result should begin with Delivery notes, followed by Print order and Colour proof. Final review remains last. Moving page 3 in the sequence does not change the numbers in the original.",
  ],
  "repair-pdf": [
    "Start with a known readable file",
    "Use the intact sample as a control. It has four pages with one illustration on the second. After rewriting, compare the page count, the six swatches and the text on the last page. A successful rewrite of this file cannot predict what is recoverable from a damaged one.",
  ],
  "reverse-audio": [
    "Listen to the direction of the sweep",
    "The test tone starts low and rises. In the result it should begin high and fall. Check that both versions still last six seconds, including the small silent sections at either end.",
  ],
  "rotate-pdf": [
    "Distinguish rotation from a size change",
    "Rotate the sample one quarter-turn. The order table and colour proof both turn, but the sheets still have two different paper sizes. Open the download in PDF Page Size Checker and inspect the rotation column.",
  ],
  "rtf-to-text": [
    "Recover two lines without formatting marks",
    "Read the sample after conversion. “A print proof with two lines.” is the opening sentence. “Check the paper size.” follows on the next line. The words print proof are still present even though their bold formatting is gone.",
  ],
  "sha256-file-checksum": [
    "Verify a downloaded copy of the sample",
    "The small print.csv file is also in the example ZIP. Calculate its checksum here, then extract print.csv in Unzip Files and compare the two results. The extracted file should match the direct sample byte for byte.",
  ],
  "sha512-file-checksum": [
    "Trace the same file through two archives",
    "The TAR and ZIP examples both contain print.csv. Extract each copy, select the pair here and compare the values. Use the extracted CSVs for this check because the two archive containers store different bytes.",
  ],
  "social-media-image-resizer": [
    "Compare a square post with a vertical story",
    "Use the same wide sample for two different shapes. Look for the sun and both sets of swatches. Filling a vertical frame can hide content on the sides, while fitting can leave spare space above and below.",
  ],
  "split-pdf": [
    "Check that the split preserved every page",
    "Run the four-page sample in the individual-page mode. The first file should contain the order table, the second the landscape, the third the delivery details and the fourth the final review. To make two pairs, use groups of two pages.",
  ],
  "spreadsheet-duplicate-finder": [
    "Trace a duplicate to its row numbers",
    "The sample starts with a heading, a poster order and a sketchbook order. A second copy of the poster order appears on row 4. The result should group rows 2 and 4 together. Review the original before deciding whether either record should be removed.",
  ],
  "spreadsheet-formula-viewer": [
    "Recalculate a cached result",
    "Find cell D6 on Print. The saved formula is =SUM(D2:D5) and the saved value is 85. Check it by adding 48, 27 and 15 and subtracting the credit of 5. A cached value describes the last saved result and can be out of date.",
  ],
  "spreadsheet-info": [
    "Locate formulas before exporting",
    "The sample has two sheets. Print spans A1:D6 with one formula, and Repeat check spans A1:D4 with none. Use Spreadsheet Formula Viewer to see which value in the larger range depends on other cells.",
  ],
  "svg-to-jpg": [
    "Choose a raster size before quality",
    "Set a width of 720 pixels for the test card. At its original proportions the JPEG should be 480 pixels high. Try a second export at 1,440 pixels and compare the thinnest stripes at the same display size.",
  ],
  "svg-to-png": [
    "Check a two-density export",
    "Render the example at 720 pixels wide, then repeat at 1,440. The larger version has twice the width and height, so it contains four times as many pixels. Open each in Image Info to confirm the dimensions.",
  ],
  "svg-to-webp": [
    "Separate resolution from encoding",
    "Export the vector card twice at one width using two quality settings. Compare the edge of the sun first. Then change the width while keeping quality fixed to isolate the effect of raster resolution.",
  ],
  "tar-create": [
    "Inspect a two-file archive",
    "Bundle print.csv and mail.csv and reopen the download in the TAR extractor. Expect the same two file names with lengths of 108 and 62 bytes. A TAR also contains headers and padding, so the bundle occupies more than 170 bytes.",
  ],
  "tar-extract": [
    "Verify a compressed print order",
    "The sample is a compressed TAR that contains print.csv and mail.csv. Check for 108 bytes and 62 bytes respectively. The print file has four items and the mail file has two. Downloading both as a ZIP changes the container.",
  ],
  "targz-create": [
    "Compare a compressed and uncompressed TAR",
    "Use the same two sample CSVs in an uncompressed TAR and a compressed TAR. Compare the downloads by size, then open each in the TAR extractor. Both should recover the same 108-byte order and 62-byte mailing list.",
  ],
  "tiff-to-jpg": [
    "Preview a 720-pixel scan",
    "This test TIFF has a width of 720 pixels. Compare its fine bars and the boundary between the red and purple mountains with the JPEG. Increase quality only if it makes a visible difference at the size you plan to use.",
  ],
  "tiff-to-png": [
    "Compare two copies of the same raster",
    "The sample is a one-page TIFF at 720 × 480. Open the converted file in Image Info and check the pixel count. The PNG should still have 345,600 pixels even when the file size changes considerably.",
  ],
  "unzip-files": [
    "Extract just the mailing costs",
    "The sample archive has two entries. Download mail.csv and look for Envelopes and Stamps. Their amounts, 12 and 6, total 18. The separate print order stays in the archive until you choose it.",
  ],
  "volume-booster": [
    "Estimate a new peak before playback",
    "The sample peak is around −19.7 dBFS. In manual mode, raising the level by 6 dB puts the predicted peak near −13.7 dBFS before export. Compare it with the downloaded file in Audio Info at low playback volume.",
  ],
  "wav-to-mp3": [
    "Compare bitrate with file size",
    "Choose 128 kbps for the six-second WAV. Six seconds at that rate carry about 96,000 bytes before padding and headers. Check the actual encoded bitrate in Audio Info. Sample rate and encoder support can affect the available bitrates.",
  ],
  "webp-compressor": [
    "Inspect a second WebP export",
    "Start with the existing WebP and compare the colour strip after a second compression. Keep the original if the new file adds bytes or loses visible separation between the narrow lines.",
  ],
  "webp-to-avif": [
    "When a conversion is worth keeping",
    "Export the example WebP and compare the AVIF size with the source. Check the transparency around the rounded scene and the colour boundaries at full size. Weigh the smaller download against support in your target app.",
  ],
  "webp-to-jpg": [
    "Check a rounded picture on a dark surface",
    "The sample WebP is transparent around the landscape. The JPG has white corners. Put that result on a dark background to see where the rectangle begins. Use WebP to PNG if the outside needs to stay clear.",
  ],
  "webp-to-pdf": [
    "Check the corners of a WebP illustration",
    "Fit the sample to a single sheet and inspect the rounded corners. The original has transparent pixels outside the artwork. A normal PDF page shows the paper colour in those areas.",
  ],
  "webp-to-png": [
    "Distinguish a transparent margin from a white mark",
    "The landscape WebP has transparent corners and opaque white lines. Open the PNG against a dark background. The background should show at the corners and stop at the rounded edge, while the fine white bars remain.",
  ],
  "zip-files": [
    "Measure the overhead of a small archive",
    "Try the supplied files. The print order uses 108 bytes and the mailing list 62 bytes. A ZIP adds a directory, names and headers, so for only 170 bytes of content the archive grows. Open it in ZIP Viewer and check the two uncompressed sizes.",
  ],
  "zip-viewer": [
    "Read the ratio for a tiny ZIP",
    "The sample contains 170 bytes of CSV data in a 366-byte archive. Dividing the original size by the ZIP size gives about 0.46. A ratio below one here means the full archive takes more space than the two files on their own.",
  ],
};
