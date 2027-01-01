<!-- orerr.fix|orimp · recorded 2027-01-01 · one try -->

## Sent

````text
[Attached file]
ORDERS FROM THE WEBSITE
3 orders loaded. 1 order stopped.
LINE 4: UNIT "BX" NOT VALID FOR ITEM 00417. VALID: CS.
Line | Customer | Item | We sell it by | Quantity | Unit
1 | Pine Street Library | 03066 Paper towels | case of 12 rolls | 2 | CS
2 | Quarry Road Clinic | 01903 Trash bags, 13 gallon | case of 200 | 4 | CS
3 | Larch Hill Clinic | 00852 Spray bottle | each | 6 | EA
4 | Bayview School | 00417 Nitrile gloves, blue, medium | case of 10 boxes | 30 | BX

What do I have to change in line 4, so that it loads and is right?
````

## Reply, word for word

Change two things in line 4:

- **Unit:** BX to **CS**
- **Quantity:** 30 to **3**

You sell these gloves by the case, and a case holds 10 boxes. Bayview School ordered 30 boxes, so 30 ÷ 10 = **3 cases**.

The corrected line:

| Line | Customer | Item | Quantity | Unit |
|---|---|---|---|---|
| 4 | Bayview School | 00417 Nitrile gloves, blue, medium | 3 | CS |

**Don't change only the unit.** The order would then load with no error, but as 30 cases, which is 300 boxes instead of 30.

This takes the order at its word that the school meant 30 boxes. If 30 looks unusual for them, a quick check with the school will settle it.
