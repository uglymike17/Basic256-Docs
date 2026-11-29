---
title: "Arraybase"
sidebar_label: "Arraybase"
---

## ArrayBase (स्टेटमेंट)

### प्रारूप

**arraybase** [0 या 1](./integerexpressions.md)\
**array base** [0 या 1](./integerexpressions.md)

### विवरण

डिफ़ॉल्ट रूप से ऐरे के मानों तक पहुँचने के लिए 0 से लेकर ऐरे की लंबाई से एक कम तक का पूर्णांक सूचकांक के रूप में इस्तेमाल होता है। arraybase स्टेटमेंट से यह व्यवहार बदला जा सकता है। आप शून्य (डिफ़ॉल्ट सूचकांक) या 1 दे सकते हैं; 1 देने पर सूचकांक 1 से शुरू होकर ऐरे की लंबाई तक जाते हैं।

### उदाहरण

    arraybase 1
    ar = {44,55,66,77,88}
    for i = 1 to ar[?]
        ? i, ar[i]
    next i

    1            44
    2            55
    3            66
    4            77
    5            88

## GetArrayBase (फ़ंक्शन)

### प्रारूप

**getarraybase**\
**getarraybase** ( )

[पूर्णांक_व्यंजक](./integerexpressions.md) लौटाता है

### विवरण

इस समय लागू ऐरे बेस — 0 या 1 — लौटाता है, जैसा [ArrayBase](./arraybase.md) स्टेटमेंट ने तय किया हो। डिफ़ॉल्ट 0 है।

यह किसी [Function](./function.md), [Subroutine](./subroutine.md) या [मॉड्यूल](./modules.md) में काम आता है जिसे ऐरे को सही तरह से सूचकांकित करना हो, चाहे बुलाने वाले प्रोग्राम ने कोई भी बेस चुना हो।

### उदाहरण

    b = getarraybase
    print "indexing starts at " + b

    arraybase 1
    print "indexing starts at " + getarraybase()

यह छापेगा:

    indexing starts at 0
    indexing starts at 1

### यह भी देखें

[ArrayBase](./arraybase.md), [ArrayLength](./arraylength.md), [Assigned](./assigned.md), [Dim](./dim.md), [Fill](./fill.md), [GetArrayBase](./arraybase.md), [Map](./map.md), [Mat](./mat.md), [Redim](./redim.md), [TypeOf](./typeof.md), [Unassign](./unassign.md), [VariableWatch](./variablewatch.md)

### इतिहास

|         |                |
|---------|----------------|
| 2.0.0.0 | इस संस्करण में नया |
