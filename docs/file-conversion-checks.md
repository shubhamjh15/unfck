# Did the conversion keep your data?

A spreadsheet that opens can still be wrong. A product code loses its leading zeros, a refund becomes a charge, or a row is silently copied twice. Use these small, synthetic files to check a converter before trusting it with your own records. The checks also work in a classroom or a bug report.

## 1. Can a table survive a PDF round trip?

Download the [four-page print order](../public/samples/v1/order.pdf). Convert it using your preferred tool or use **Try a sample file** in [PDF to Excel](https://unfck.site/tools/pdf-to-excel). Open the sheet containing the order. Before editing any cells, check these values.

| Check | Expected result | Why it matters |
| --- | --- | --- |
| First code in A2 | `0012` stored as text | A cell displaying 0012 can still contain the number 12. Try `=ISTEXT(A2)`. |
| Last amount in D5 | `-5` stored as a number | A text value may disappear from a sum. Try `=ISNUMBER(D5)`. |
| `=SUM(D2:D5)` | `85` | The three charges are 48, 27 and 15. A missing credit produces 90. A flipped sign produces 95. |
| Number of amounts | `=COUNT(D2:D5)` returns 4 | A plausible total alone cannot prove every row was imported. |

A different converter might put the table in a different position. Adjust the references to the four data rows. If a result fails, [compare the original values](../public/samples/v1/print.csv) in a plain text editor before opening the CSV in a spreadsheet. Automatic number detection can change the code a second time.

## 2. Can you find the duplicate without deleting either row?

Open [the repeated order](../public/samples/v1/duplicates.xlsx) in the [spreadsheet duplicate finder](https://unfck.site/tools/spreadsheet-duplicate-finder). Compare complete records and leave the source intact. Spreadsheet rows 2 and 4 contain the same code, item, quantity and amount. That is **one duplicate group involving two rows**. Removing both rows would lose a valid order. In a real ledger, check a transaction identifier before removing even one.

## 3. Why does the print preview shrink every other page?

Check the same [print order](../public/samples/v1/order.pdf) with the [PDF page size checker](https://unfck.site/tools/pdf-page-size-checker). Pages 1 and 3 are US Letter. Pages 2 and 4 are A4. Letter is wider and shorter, so fitting both to a single paper size changes their scale differently.

[Resize a copy to A4](https://unfck.site/tools/change-pdf-page-size), check all four page sizes again, and zoom in on the table edges. A consistent page box is only half the test. The content also needs to fit.

## 4. Can a ZIP get bigger?

Use [print.csv](../public/samples/v1/print.csv) and [mail.csv](../public/samples/v1/mail.csv) in [ZIP Files](https://unfck.site/tools/zip-files). Together the original files occupy 170 bytes with their original line endings. The sample archive takes 366 bytes. The 196 additional bytes include the cost of keeping two file names and the archive directory. Different compression settings and metadata can produce different totals.

For a repeatable check, run this from the repository root with Python 3. It compares the extracted bytes without writing any files.

```python
from pathlib import Path
from zipfile import ZipFile

root = Path("public/samples/v1")
archive = root / "orders.zip"
names = ["print.csv", "mail.csv"]
with ZipFile(archive) as z:
    assert sorted(z.namelist()) == sorted(names)
    for name in names:
        assert z.read(name) == (root / name).read_bytes()
print(sum((root / name).stat().st_size for name in names), archive.stat().st_size)
```

## Reproduce or report a difference

The [sample generator](../scripts/sample-files.mjs) shows how the files are built. Record the input file name, browser version, settings and observed value. The examples test a small set of cases. Scans, complex layouts, merged cells and other languages need separate checks. Use the supplied sample instead of attaching a private document to a public issue.
