---
title: "Sintaxis de las etiquetas"
sidebar_label: "Sintaxis de las etiquetas"
---

#### Etiqueta

Una línea puede empezar, si se quiere, con una etiqueta seguida sin espacio de dos puntos, para usarla como destino de [goto](./goto.md), [gosub](./gosub.md) u [onerror](./onerror.md).

    print "before"
    gosub display
    print "after"
    end

    display:  print "in gosub"
    return
