<!-- low.make|stock · recorded 2027-01-01 · one try -->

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

Give me a formula for column D that says ORDER when there's less on hand than the minimum.
````

## Reply, word for word

Put this in D2 and fill it down to your last row:

```
=IF(COUNT(B2:C2)<2,"CHECK",IF(B2<C2,"ORDER",""))
```

It says ORDER when there's less on hand than the minimum, and stays blank when there's enough. I added **CHECK** for rows where either number is missing or isn't a plain number, because you have both kinds in the rows you sent:

- **Bleach, "2 cs":** the sheet reads this as text, so a simple `B2<C2` formula would never say ORDER, even if you're nearly out. Replace it with a plain number in the same unit as the minimum. If the 30 means bottles, enter the number of bottles in those 2 cases.
- **Face masks, blank:** a simple formula would treat this as 0 and say ORDER, but it may just not have been counted.

Your sample rows should come out like this:

| Row | Item | D |
|---|---|---|
| 2 | Floor cleaner | (blank) |
| 3 | Mop heads | ORDER |
| 4 | Bleach | CHECK |
| 5 | Face masks | CHECK |
| 6 | Paper cups | ORDER |
| 7 | Sponges | (blank) |

Sponges stay blank because 60 on hand isn't less than the minimum of 60. If you want to order when you're right at the minimum too, change `B2<C2` to `B2<=C2`.

Once it's filled down, filter column D for CHECK and fix those rows first. They'll change to ORDER or blank on their own.
