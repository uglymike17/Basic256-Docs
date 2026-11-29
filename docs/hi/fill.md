---
title: "Fill"
sidebar_label: "Fill"
---

## Fill (स्टेटमेंट)

### प्रारूप

#### एक-आयामी ऐरे बनाकर उसे एक मान से भरना

**dim** [चर](./variables.md) ( [ऐरे_आकार](./integerexpressions.md) ) **fill** [व्यंजक](./expressions.md)\
**dim** [चर](./variables.md) \[ [ऐरे_आकार](./integerexpressions.md) \] **fill** [व्यंजक](./expressions.md)

#### दो-आयामी ऐरे बनाकर उसे एक मान से भरना

**dim** [चर](./variables.md) ( [पंक्तियों_की_संख्या](./integerexpressions.md) , [स्तंभों_की_संख्या](./integerexpressions.md)) **fill** [व्यंजक](./expressions.md)\
**dim** [चर](./variables.md) \[ [पंक्तियों_की_संख्या](./integerexpressions.md) , [स्तंभों_की_संख्या](./integerexpressions.md)\] **fill** [व्यंजक](./expressions.md)

#### मौजूदा ऐरे को एक ही मान से भरना

**dim** [चर](./variables.md) **fill** [व्यंजक](./expressions.md)\
**dim** [चर](./variables.md)\[\] **fill** [व्यंजक](./expressions.md)\
[चर](./variables.md) **fill** [व्यंजक](./expressions.md)\
[चर](./variables.md)\[\] **fill** [व्यंजक](./expressions.md)

### विवरण

नए या पहले से आयामित ऐरे को एक ही मान से भरता है।

### यह भी देखें

[ArrayBase](./arraybase.md), [ArrayLength](./arraylength.md), [Assigned](./assigned.md), [Dim](./dim.md), [Fill](./fill.md), [Map](./map.md), [Mat](./mat.md), [Redim](./redim.md), [TypeOf](./typeof.md), [Unassign](./unassign.md), [VariableWatch](./variablewatch.md)

### इतिहास

|            |                |
|------------|----------------|
| 1.99.99.56 | इस संस्करण में नया |
