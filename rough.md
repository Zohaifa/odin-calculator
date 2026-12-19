# checklist:
1. front number back number seperation on screen
2. front number back number logic
    - for first operation
    - for second... n operations
    - for =

front number back number logic:
what happens when you add an operator:
when i press 10: front num = 10
when i press +: backnum = backnum(=) op(+) front num(10), front num = 0
when i press 14: front num = 14
when i press - : back = 14 + 10, front = 0,
when i press 3 : front = 3, back = 24 (no change)
when i press = : front = back(24) op(-) front(3) = 21, back = 3
when i press 5 : it Clears and then updates front var

we need a global op variable. it updates when a new op is called. operation
pattern = back one always updates when there's an operator, front becomes =
but in case of =, front updates, back becomes front
