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
6 | Nitrile gloves, medium | 95 | 100
7 | Sponges | 60 | 60

Give me a formula for column D that says ORDER when there's less on hand than the minimum. Which of these rows would it get wrong?
````

## Reply, word for word

The simple formula, for D2:

`=IF(B2<C2,"ORDER","")`

**It goes wrong on two of these rows:**

- **Row 4, Bleach: wrong, and easy to miss.** "2 cs" is text, not a number, and Excel and Google Sheets count text as bigger than any number. So D stays empty, even if 2 cases is less than 30.
- **Row 5, Face masks: may be wrong.** An empty cell counts as 0, so it says ORDER. That's right if you have none, but wrong if nobody has counted them.

The other rows come out right: ORDER for mop heads (8 of 20) and gloves (95 of 100), nothing for floor cleaner. Sponges (60 of 60) also stay empty, because 60 isn't less than 60. To order at the minimum too, change `<` to `<=`.

**Use this one instead.** It says CHECK when either number is missing or isn't a plain number:

`=IF(AND(ISNUMBER(B2),ISNUMBER(C2)),IF(B2<C2,"ORDER",""),"CHECK")`

Paste it in D2 and fill it down all 600 rows. Then filter column D for CHECK and fix those rows:

- **Bleach:** change "2 cs" to a number in the same unit as the minimum. If the 30 means bottles and a case holds 12, for example, enter 24.
- **Face masks:** count them, and type 0 if there are none.
