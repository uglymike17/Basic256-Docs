---
title: "Etiquetas"
sidebar_label: "Etiquetas"
---

#### Etiqueta

Uma linha pode começar, opcionalmente, com uma etiqueta seguida (sem espaço) de dois pontos, para servir de destino a um [goto](./goto.md), [gosub](./gosub.md) ou [onerror](./onerror.md).

    print "before"
    gosub display
    print "after"
    end

    display:  print "in gosub"
    return
