---
title: "लेबल सिंटैक्स"
sidebar_label: "लेबल सिंटैक्स"
---

#### लेबल

कोई पंक्ति वैकल्पिक रूप से एक लेबल से शुरू हो सकती है, जिसके तुरंत बाद (बिना स्पेस) कोलन हो; यह [goto](./goto.md), [gosub](./gosub.md) या [onerror](./onerror.md) के गंतव्य के रूप में इस्तेमाल होता है।

    print "before"
    gosub display
    print "after"
    end

    display:  print "in gosub"
    return
