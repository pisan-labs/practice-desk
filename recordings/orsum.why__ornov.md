<!-- orsum.why|ornov · recorded 2027-01-01 · one try -->

## Sent

````text
[Attached file]
THE STOCK SHEET
What is on the shelves, in dollars. Counted on October 1 and on November 2, 2026.
C10 is =SUM(C2:C8). D10 is =SUM(D2:D8).
Row | B: Shelf | C: October | D: November
2 | Gloves | 17,100 | 18,400
3 | Soap | 6,800 | 6,250
4 | Paper | 13,500 | 12,900
5 | Trash bags | 4,050 | 4,300
6 | Cleaners | 4,900 | 5,150
7 | Mops and brushes | 2,650 | 2,700
8 | Cups | 2,100 | 1,900
9 | Masks | 3,000 | 3,400
10 | Total | 51,100 | 51,600

Is November's total right? If it isn't, show me why, and what else may be wrong because of it.
````

## Reply, word for word

**No. November's total should be $55,000, not $51,600.** It's $3,400 too low because the formula leaves out Masks.

**Why:** D10 is `=SUM(D2:D8)`, so it stops at row 8 (Cups). Masks are in row 9.

| | November |
|---|---|
| Gloves | 18,400 |
| Soap | 6,250 |
| Paper | 12,900 |
| Trash bags | 4,300 |
| Cleaners | 5,150 |
| Mops and brushes | 2,700 |
| Cups | 1,900 |
| **Rows 2 to 8, what the sheet adds up** | **51,600** |
| Masks (row 9, left out) | 3,400 |
| **Correct total** | **55,000** |

**The fix:** change D10 to `=SUM(D2:D9)` and C10 to `=SUM(C2:C9)`.

**What else is wrong because of it**

1. **October's total.** C10 has the same mistake.

| | Sheet says | Correct | Short by |
|---|---|---|---|
| October | 51,100 | **54,100** | 3,000 |
| November | 51,600 | **55,000** | 3,400 |
| Change | +500 | **+900** | 400 |

2. **The change from October to November.** Stock went up by $900, not $500.

**What else may be wrong**

- **Anything that uses these totals:** reports, the accounts, insurance values, charts, or each shelf's share of the total. I can't see those from here, so check wherever 51,100 or 51,600 was used.
- **Earlier months or other copies of the sheet.** Masks may have been added as a new row below the old range. If so, every total since then has the same gap.

**To keep it from happening again:** when you add a shelf, insert the row in the middle of the list, not just above the total, and then check that the formula covers every row.

The shelf amounts themselves may be fine. I can only check the adding, not the counts.
