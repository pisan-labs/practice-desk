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
6 | Nitrile gloves, medium | 95 | 100
7 | Sponges | 60 | 60

Give me a formula for column D that says ORDER when there's less on hand than the minimum.
````

## Reply, word for word

Put this in D2 and fill it down to the last row:

```
=IF(COUNT(B2:C2)<2,"CHECK",IF(B2<C2,"ORDER",""))
```

It says **ORDER** when there's less on hand than the minimum, stays blank when there's enough, and says **CHECK** when either number is missing or isn't a plain number.

I added CHECK because two of your six rows would go wrong with a simple formula:

- **Bleach, "2 cs":** Excel treats this as text and would leave it blank, so you'd never be told to order. Change it to the number of bottles.
- **Face masks, empty:** Excel would read this as 0 and say ORDER, even though it may just not have been counted.

Your rows should come out like this:

| Row | Item | D |
|---|---|---|
| 2 | Floor cleaner | |
| 3 | Mop heads | ORDER |
| 4 | Bleach | CHECK |
| 5 | Face masks | CHECK |
| 6 | Nitrile gloves, medium | ORDER |
| 7 | Sponges | |

Sponges stay blank because 60 is equal to the minimum, not less. If you want to order at the minimum too, change `B2<C2` to `B2<=C2`.

Once it's filled down, filter column D for CHECK and fix those rows first, since there are probably more among the 600.
