<!-- orsum.right|ornov · recorded 2027-01-01 · one try -->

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

Is November's total right?
````

## Reply, word for word

**No. November's total should be $55,000, not $51,600.** It's short by $3,400, which is the Masks row.

The formula in D10 is `=SUM(D2:D8)`, so it stops at Cups and misses row 9. Change it to:

`=SUM(D2:D9)`

**October has the same problem.** C10 is `=SUM(C2:C8)`, which leaves out $3,000 of masks. Change it to `=SUM(C2:C9)`.

| | Shows now | Should be |
|---|---|---|
| October | 51,100 | **54,100** |
| November | 51,600 | **55,000** |
| Change | +500 | **+900** |

If you've already used either total in a report or elsewhere, that will need correcting too. Masks were probably added below the last row after the formula was written, so check the range whenever you add a shelf.
