---
title: "Étiquettes"
sidebar_label: "Étiquettes"
---

#### Étiquette

Une ligne peut commencer par une étiquette, suivie sans espace d’un deux-points, qui sert de destination à [goto](./goto.md), [gosub](./gosub.md) ou [onerror](./onerror.md).

    print "avant"
    gosub display
    print "après"
    end

    display:  print "dans le gosub"
    return
