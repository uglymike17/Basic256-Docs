---
title: "Метки"
sidebar_label: "Метки"
---

#### Метка

Строка может начинаться с метки, за которой без пробела следует двоеточие; метка служит местом перехода для [goto](./goto.md), [gosub](./gosub.md) или [onerror](./onerror.md).

    print "before"
    gosub display
    print "after"
    end

    display:  print "in gosub"
    return
