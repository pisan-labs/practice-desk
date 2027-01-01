<!-- web.keep|ten · recorded 2027-01-01 · one try -->

## Sent

````text
[Attached file]
TEN ITEM NUMBERS
Item | Name
00417 | Nitrile gloves, medium
01180 | Table paper
3-10 | Mop handle
00852 | Spray bottle
12-2 | Hose connector
03066 | Paper towels
02231 | Hand soap refill
4-11 | Bottle brush
00733 | Hand sanitizer
01904 | Trash bags, 55 gallon

Put these in a table that I can paste into a spreadsheet, and tell me how to keep the item numbers exactly as they are.
````

## Reply, word for word

**Set the column to text before you paste.** Otherwise the spreadsheet will turn 00417 into 417, and 3-10 into a date like 10-Mar.

**1. Format the column first**
- **Excel:** Click the letter at the top of the column for the item numbers. On the Home tab, open the box that says "General" and pick **Text**.
- **Google Sheets:** Click the column letter, then **Format > Number > Plain text**.

**2. Copy this table** (the columns are separated by tabs, so it will fill two columns)

```
Item	Name
00417	Nitrile gloves, medium
01180	Table paper
3-10	Mop handle
00852	Spray bottle
12-2	Hose connector
03066	Paper towels
02231	Hand soap refill
4-11	Bottle brush
00733	Hand sanitizer
01904	Trash bags, 55 gallon
```

**3. Paste without formatting**
- Click the top cell of the text column and press **Ctrl+Shift+V** (Cmd+Shift+V on a Mac).
- If that doesn't work in your version of Excel, right-click the cell and choose **Paste Special > Text**, or "Match Destination Formatting."

**4. Check these after pasting**
- **00417, 01180, 00852, 03066, 02231, 00733 and 01904** still start with a zero.
- **3-10, 12-2 and 4-11** haven't become dates.

If any did change, switching the column to text afterward won't bring them back. Undo, set the column to text, and paste again.

**If you save it as a CSV file:** opening it in Excel by double-clicking can strip the zeros again. Keep it as a normal Excel file, or bring the CSV in through **Data > From Text/CSV** and set the item column to Text.
