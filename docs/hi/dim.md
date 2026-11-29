---
title: "Dim"
sidebar_label: "Dim"
---

## Dim (स्टेटमेंट)

### प्रारूप

#### एक-आयामी ऐरे बनाना

**dim** [चर](./variables.md) ( [ऐरे_आकार](./integerexpressions.md) )\
**dim** [चर](./variables.md) ( [ऐरे_आकार](./integerexpressions.md) ) **fill** [व्यंजक](./expressions.md)\
**dim** [चर](./variables.md) \[ [ऐरे_आकार](./integerexpressions.md) \]\
**dim** [चर](./variables.md) \[ [ऐरे_आकार](./integerexpressions.md) \] **fill** [व्यंजक](./expressions.md)

#### दो-आयामी ऐरे बनाना

**dim** [चर](./variables.md) ( [पंक्तियों_की_संख्या](./integerexpressions.md) , [स्तंभों_की_संख्या](./integerexpressions.md))\
**dim** [चर](./variables.md) ( [पंक्तियों_की_संख्या](./integerexpressions.md) , [स्तंभों_की_संख्या](./integerexpressions.md)) **fill** [व्यंजक](./expressions.md)\
**dim** [चर](./variables.md) \[ [पंक्तियों_की_संख्या](./integerexpressions.md) , [स्तंभों_की_संख्या](./integerexpressions.md)\]\
**dim** [चर](./variables.md) \[ [पंक्तियों_की_संख्या](./integerexpressions.md) , [स्तंभों_की_संख्या](./integerexpressions.md)\] **fill** [व्यंजक](./expressions.md)

#### सूची से ऐरे बनाना और भरना

**dim** [चर](./variables.md) = [{ सूची ... }](./lists.md)\
**dim** [चर](./variables.md)\[\] = [{ सूची ... }](./lists.md)\
**dim** [चर](./variables.md) = [{ { सूची ... }, { सूची ... } ... }](./lists.md)\
**dim** [चर](./variables.md)\[\] = [{ { सूची ... }, { सूची ... } ... }](./lists.md)

#### एक ऐरे को दूसरे में कॉपी करना

**dim** [चर](./variables.md) = [चर](./variables.md)\[\]\
**dim** [चर](./variables.md)\[\] = [चर](./variables.md)\[\]

#### मौजूदा ऐरे को एक ही मान से भरना

**dim** [चर](./variables.md) **fill** [व्यंजक](./expressions.md)\
**dim** [चर](./variables.md)\[\] **fill** [व्यंजक](./expressions.md)

### विवरण

*पूर्णांक* लंबाई का एक नया एक-आयामी ऐरे, या *पंक्ति* और *स्तंभ* से पहुँचा जा सकने वाला दो-आयामी ऐरे बनाता है। हर तत्व को एक आरंभिक मान मिलता है ताकि उसे तुरंत पढ़ा जा सके: जिस चर का नाम **$** पर ख़त्म होता है वह खाली स्ट्रिंग से, और बाकी हर चर पूर्ण संख्या 0 से भरा जाता है। सभी तत्वों को अपने मान से भरने के लिए fill विकल्प जोड़ सकते हैं।\
ऐरे के पहले तत्व का सूचकांक 0 (शून्य) होता है। सूचकांक 0 से लंबाई-1 तक होते हैं।

**dim** स्टेटमेंट से किसी दूसरे ऐरे की प्रति के रूप में नया ऐरे भी बनाया जा सकता है। “DIM var = var” रूप मेमोरी में नया ऐरे बनाकर मूल ऐरे का सारा डेटा उसमें कॉपी कर देता है।

### उदाहरण

    dim z = {1, 2, 3, 4, 5}
    print z[0] + " " + z[4]

यह छापेगा:

    1 5

### दूसरा उदाहरण

    dim c(4)
    c[0] = "cow"
    c[1] = "brown"
    c[2] = "how"
    c[3] = "now"
    print c[2] + " " + c[3] + " ";
    print c[1] + " " + c[0] + "?"

यह छापेगा:

    how now brown cow?

### यह भी देखें

[ArrayBase](./arraybase.md), [ArrayLength](./arraylength.md), [Assigned](./assigned.md), [Dim](./dim.md), [Fill](./fill.md), [Map](./map.md), [Mat](./mat.md), [Redim](./redim.md), [TypeOf](./typeof.md), [Unassign](./unassign.md), [VariableWatch](./variablewatch.md)

### इतिहास

|            |                                                       |
|------------|-------------------------------------------------------|
| 1.99.99.55 | प्रलेखन साफ़ किया और ऐरे कॉपी जोड़ी गई।               |
| 1.99.99.56 | fill खंड जोड़ा गया                                    |
| 1.99.99.57 | fill के और विकल्प जोड़े गए                            |
| 1.99.99.72 | एक ऐरे से दूसरा सेट करते समय \[\] जोड़ा गया          |
| 2.1        | तत्व बिना मान के छोड़े जाने के बजाय 0 से (या $ वाले नाम में "" से) भरे जाते हैं |
