---
title: "Zusammengesetzte Anweisungen"
sidebar_label: "Zusammengesetzte Anweisungen"
---

#### Zusammengesetzte Anweisung

Mehrere Anweisungen können in einer einzigen Zeile stehen, wenn sie durch einen : (Doppelpunkt) getrennt werden; das nennt man eine zusammengesetzte Anweisung. Im Sinne der Sprache gilt auch eine einzelne Anweisung als „zusammengesetzte Anweisung“.

    total= 0: for t=1 to 10: total = total + t: next t: print "the total of 1 to 10 is " + total

Besondere Vorsicht ist geboten, wenn [if/then](./if.md)-Anweisungen in einer zusammengesetzten Zeile stehen:
