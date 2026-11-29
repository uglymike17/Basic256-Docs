---
title: "Assigned"
sidebar_label: "Assigned"
---

## Assigned (स्टेटमेंट)

### प्रारूप

**assigned**([चर](./variables.md))\
**assigned**([ऐरे_चर\[i](./arrayelements.md)\])\
**assigned**([ऐरे_चर\[पंक्ति, स्तंभ](./arrayelements.md)\])\
**assigned**([मैप_चर\[कुंजी](./mapelements.md)\])

[बूलियन_व्यंजक](./booleanexpressions.md) लौटाता है

### विवरण

अगर इस चर, ऐरे तत्व या मैप तत्व को कोई मान दिया गया है तो true लौटाता है, और अगर नहीं दिया गया या [Unassign](./unassign.md) ने उसे साफ़ कर दिया है तो false। यह प्रोग्राम को कभी नहीं रोकता, इसलिए किसी चर को पढ़ने से पहले जाँचने का यही तरीका है। मैप के लिए यह बताता है कि कुंजी मैप में है या नहीं, जैसा [*कुंजी* in *मैप*](./mapelements.md) बताता है। [Dim](./dim.md) से बने ऐरे का तत्व असाइन माना जाता है, क्योंकि DIM उसे 0 से भर देता है।

### उदाहरण

    a = 5
    print assigned(a)
    print assigned(b)
    dim c(3)
    print assigned(c[1])
    unassign c[1]
    print assigned(c[1])
    map ages
    ages["Ann"] = 12
    print assigned(ages["Ann"])
    print assigned(ages["Bob"])

यह दिखाएगा:

    1
    0
    1
    0
    1
    0

### यह भी देखें

[ArrayBase](./arraybase.md), [ArrayLength](./arraylength.md), [Assigned](./assigned.md), [Dim](./dim.md), [Fill](./fill.md), [Map](./map.md), [Mat](./mat.md), [Redim](./redim.md), [TypeOf](./typeof.md), [Unassign](./unassign.md), [VariableWatch](./variablewatch.md)

### इतिहास

|         |                        |
|---------|------------------------|
| 2.0.0.0 | इस संस्करण में नया     |
| 2.3.2   | मैप में न होने वाली कुंजी त्रुटि 126, "Map key has not been assigned a value" देने के बजाय false लौटाती है |
