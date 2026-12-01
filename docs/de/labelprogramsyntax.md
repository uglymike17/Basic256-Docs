---
title: "Sprungmarken"
sidebar_label: "Sprungmarken"
---

#### Sprungmarke

Eine Zeile kann optional mit einer Sprungmarke beginnen, auf die ohne Leerzeichen ein Doppelpunkt folgt. Sie dient als Ziel für [goto](./goto.md), [gosub](./gosub.md) oder [onerror](./onerror.md).

    print "before"
    gosub display
    print "after"
    end

    display:  print "in gosub"
    return
