---
title: "Cls"
sidebar_label: "Cls"
---

## Cls (Istruzione)

### Formato

**cls**

### Descrizione

Cancella la finestra di testo.

I colori e il tipo di carattere vengono **mantenuti**, come ha sempre fatto una console, così un programma che ha impostato [TextColor](./textcolor.md), [TextBackground](./textbackground.md) o [TextFont](./textfont.md) può cancellare lo schermo tutte le volte che vuole senza dover ridire che cosa desidera. Tutto torna normale all'avvio di un programma, quindi un programma non può mai lasciare la finestra al successivo in uno stato in cui il testo è invisibile.

Il cursore resta nell'angolo in alto a sinistra, quindi il prossimo [Print](./print.md) parte da lì. In una finestra fissata da [TextScreen](./textscreen.md) lo schermo viene svuotato e il cursore torna a 0, 0 allo stesso modo.

### Vedi anche

[Locate](./locate.md), [Print](./print.md), [TextBackground](./textbackground.md), [TextChar](./textchar.md), [TextCol](./textcol.md), [TextColor](./textcolor.md), [TextFont](./textfont.md), [TextRow](./textrow.md), [TextScreen](./textscreen.md)
