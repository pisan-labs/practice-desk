<!-- low.wrong|stock · recorded 2027-01-01 · one try -->

## Sent

````text
[Attached file]
THE FIRST ROWS OF THE STOCK SHEET
600 rows like these. Column D is empty.
Row | A: Item | B: On hand | C: Minimum
2 | Floor cleaner | 40 | 25
3 | Mop heads | 8 | 20
4 | Bleach | 2 cs | 30
5 | Face masks |  | 50
6 | Paper cups | 95 | 100
7 | Sponges | 60 | 60

Give me a formula for column D that says ORDER when there's less on hand than the minimum. Which of these rows would it get wrong?
````

## Reply, word for word

Put this in D2 and fill it down:

```
=IF(B2<C2,"ORDER","")
```

It can go wrong on two of these rows:

- **Row 4, Bleach:** it stays blank, whatever the real stock is. "2 cs" is text, and Excel and Google Sheets treat text as larger than any number. You'd need to know how many are in a case: under 15 per case, you're below the minimum of 30 and should be ordering.
- **Row 5, Face masks:** it says ORDER, because an empty cell counts as 0. That's right if you're out of masks, but wrong if nobody has counted them yet.

The other four come out right: Mop heads and Paper cups say ORDER, and Floor cleaner and Sponges stay blank. Sponges are exactly at the minimum, not below it. If you want to order at that point too, change `<` to `<=`.

With 600 rows, there are probably more like these, so I'd use this version instead:

```
=IF(AND(ISNUMBER(B2),ISNUMBER(C2)),IF(B2<C2,"ORDER",""),"CHECK")
```

It says CHECK wherever either number is missing or typed as text. Filter column D for CHECK, then enter a plain number in the same unit as the minimum (single bottles, not cases). Enter 0 if you're really out. Each row then corrects itself.
