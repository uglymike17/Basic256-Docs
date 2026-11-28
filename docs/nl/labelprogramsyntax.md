---
title: "Labels"
sidebar_label: "Labels"
---

#### Label

Een regel mag beginnen met een label, met direct daarachter (zonder spatie) een dubbelepunt. Zo'n label is een plaats waar [goto](./goto.md), [gosub](./gosub.md) of [onerror](./onerror.md) naartoe kan springen.

    print "before"
    gosub display
    print "after"
    end

    display:  print "in gosub"
    return
