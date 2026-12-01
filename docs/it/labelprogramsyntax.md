---
title: "Etichette"
sidebar_label: "Etichette"
---

#### Etichetta

Una riga può iniziare facoltativamente con un'etichetta seguita, senza spazio, dai due punti, da usare come destinazione di un [goto](./goto.md), [gosub](./gosub.md) o [onerror](./onerror.md).

    print "before"
    gosub display
    print "after"
    end

    display:  print "in gosub"
    return
