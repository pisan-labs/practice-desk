<!-- web.table|ten · recorded 2027-01-01 · one try -->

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

Put these in a table that I can paste into a spreadsheet.
````

## Reply, word for word

**Before you paste, set the item number column to Text.** Otherwise the spreadsheet will drop the leading zeros (00417 becomes 417) and turn 3-10, 12-2 and 4-11 into dates.

1. Select the whole column where the item numbers will go.
2. **Excel:** Home tab, open the number format list (it says "General"), and choose **Text**.
   **Google Sheets:** Format > Number > **Plain text**.
3. Copy the block below and click the first cell of that column.
4. Paste without formatting: **Ctrl+Shift+V** (**Cmd+Shift+V** on a Mac). If that doesn't work in your version of Excel, right-click the cell and choose **Match Destination Formatting**.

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

**Check after pasting:** the first item should read 00417 and the mop handle should read 3-10. If either one changed, undo, set the column to Text and paste again. Changing the format afterwards won't bring the original numbers back.
