<!-- orerr.mean|orimp · recorded 2027-01-01 · one try -->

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

What does this message mean?
````

## Reply, word for word

Three of the four website orders went through. The fourth, **Bayview School's gloves**, was stopped and isn't in the system yet.

**Why it stopped:** the order came in as 30 **BX** (almost certainly "boxes"), but item 00417 is only sold by the **case** (CS), and one case holds 10 boxes. The system doesn't convert boxes to cases, so it rejected the line.

**How to fix it:** if the school wants 30 boxes, that's 30 ÷ 10 = **3 cases**. Change line 4 to:

- Quantity: **3**
- Unit: **CS**

**Don't just change BX to CS and leave the 30.** The system would probably accept it, and the school would get 30 cases, which is 300 boxes.

Before you load it again, a quick call or email to the school is worthwhile: "You ordered 30 boxes of the blue medium gloves. That's 3 cases of 10 boxes. Is that right?"

Lines 1 to 3 need nothing for this error. When you fix line 4, load only that line if you can, so that the other three orders don't go in twice.
