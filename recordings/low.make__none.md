<!-- low.make|none · recorded 2027-01-01 · one try -->

## Sent

````text
Give me a formula for column D that says ORDER when there's less on hand than the minimum.
````

## Reply, word for word

Put this in D2 and fill it down:

```
=IF(B2<C2,"ORDER","")
```

I assumed that the on-hand count is in column B, the minimum is in column C, and your data starts in row 2. If yours are elsewhere, change those letters and the row number.

An item that is exactly at its minimum stays blank. If you want those to say ORDER too, use `<=` instead of `<`.

A blank on-hand cell counts as 0, so it will show ORDER.
