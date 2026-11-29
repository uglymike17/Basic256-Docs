---
title: "Typeof"
sidebar_label: "Typeof"
---

## TypeOf (फ़ंक्शन)

### प्रारूप

**typeof** ( व्यंजक )\
**typeof** ( चर )\
[पूर्णांक_व्यंजक](./integerexpressions.md) लौटाता है

### विवरण

दिए गए मान के प्रकार को दर्शाने वाली एक संख्या लौटाता है।

| लौटाए जाने वाले मान |       |                     |
|-----------------|-------|---------------------|
| स्थिरांक        | मान | प्रकार                |
| TYPE_UNASSIGNED | 0     | बिना मान वाला चर |
| TYPE_INT        | 1     | पूर्णांक             |
| TYPE_FLOAT      | 2     | दशमलव संख्या      |
| TYPE_STRING     | 3     | स्ट्रिंग              |
| TYPE_ARRAY      | 4     | ऐरे चर      |
| TYPE_REF        | 5     | चर संदर्भ  |
| TYPE_MAP        | 6     | मैप                 |

### उदाहरण

    print typeof(a)
    print typeof(1)
    print typeof(42.345)
    print typeof("stuff")
    dim b(99)
    print typeof(b)

यह कुछ ऐसा दिखाएगा:

    0
    1
    2
    3
    4

### यह भी देखें

[ArrayBase](./arraybase.md), [ArrayLength](./arraylength.md), [Assigned](./assigned.md), [Dim](./dim.md), [Fill](./fill.md), [Map](./map.md), [Redim](./redim.md), [TypeOf](./typeof.md), [Unassign](./unassign.md), [VariableWatch](./variablewatch.md)

### इतिहास

|           |                |
|-----------|----------------|
| 1.99.99.8 | इस संस्करण में नया |
| 2.0.0.0   | मैप जोड़ा गया      |
