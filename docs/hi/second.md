---
title: "Second"
sidebar_label: "Second"
---

## Second (फ़ंक्शन)

### प्रारूप

**second**\
**second** ( )

[पूर्णांक_व्यंजक](./integerexpressions.md) लौटाता है

### विवरण

सिस्टम घड़ी के अनुसार वर्तमान मिनट का सेकंड (0-59) लौटाता है।

### उदाहरण

    # तारीख़ अच्छे ढंग से दिखाएँ
    dim months$(12)
    months$ = {"January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"}
    print year + "-" + months$[month] + "-" + right("0" + day, 2)
    # समय सुंदर ढंग से दिखाएँ
    h = hour
    if h > 12 then
    h = h - 12
    ampm$ = "PM"
    else
    ampm$ = "AM"
    end if
    if h = 0 then h = 12
    print  right("0" + h, 2) + "-" + right("0" + minute, 2) + "-" + right("0" + second, 2) + " " + ampm$

यह कुछ ऐसा छापेगा:\

    2010-July-15
    10-00-02 PM

### यह भी देखें

[Day](./day.md), [Hour](./hour.md), [Minute](./minute.md), [Month](./month.md), [Msec](./msec.md), [Second](./second.md), [Year](./year.md)

### इतिहास

|       |                |
|-------|----------------|
| 0.9.4 | इस संस्करण में नया |
