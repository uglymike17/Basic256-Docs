---
title: "Month"
sidebar_label: "Month"
---

## Month (फ़ंक्शन)

### प्रारूप

**month**\
**month** ( )

[पूर्णांक_व्यंजक](./integerexpressions.md) लौटाता है

### विवरण

सिस्टम घड़ी के अनुसार वर्तमान महीना लौटाता है। जनवरी 0 है, फ़रवरी 1… दिसंबर 11।

### उदाहरण

    cls
    dim n$(12)
    n$ = {"Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"}
    print day + "-" + n$[month] + "-" + year

नए साल के दिन यह दिखाएगा:

    1-Jan-2010

### यह भी देखें

[Day](./day.md), [Hour](./hour.md), [Minute](./minute.md), [Month](./month.md), [Msec](./msec.md), [Second](./second.md), [Year](./year.md)

### इतिहास

|       |                |
|-------|----------------|
| 0.9.4 | इस संस्करण में नया |
