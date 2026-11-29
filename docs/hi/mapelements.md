---
title: "मैप के तत्व"
sidebar_label: "मैप के तत्व"
---

## मैप के तत्व

### प्रारूप

**map** \[ [कुंजी](./stringexpressions.md) \]

### विवरण

[Map](./map.md) स्टेटमेंट से किसी चर को मैप घोषित करने के बाद, आप वर्ग कोष्ठकों में कुंजी लिखकर मैप में मान सेट और पढ़ सकते हैं।

कुंजियाँ स्ट्रिंग मान/व्यंजक होनी चाहिए। कुंजी के रूप में पूर्णांक या दशमलव देने पर वह स्ट्रिंग में बदल जाती है। कुंजियों में छोटे-बड़े अक्षरों का फ़र्क़ पड़ता है: "Ann" और "ann" दो अलग कुंजियाँ हैं।

मैप में न होने वाली कुंजी पढ़ना त्रुटि 126, "Map key has not been assigned a value" है, वैसे ही जैसे कभी मान न पाए चर को पढ़ना (इसे कैसे बताया जाता है यह "चलते समय बिना मान वाले चरों पर" वरीयता पर निर्भर है)। कुंजी है या नहीं यह पूछने के लिए **in** इस्तेमाल करें: *कुंजी* **in** *मैप* सत्य है जब मैप में वह कुंजी हो और असत्य जब न हो, और यह प्रोग्राम को कभी नहीं रोकता। [Assigned](./assigned.md) भी यही उत्तर देता है।

### उदाहरण

    map ages
    ages["Ann"] = 12
    ages["Cy"] = 9
    if "Bob" in ages then
        print "Bob is " + ages["Bob"]
    else
        print "Bob is not in the map"
    end if
    print "Ann" in ages

यह दिखाएगा:

    Bob is not in the map
    1

BASIC256 2.3.2 से पहले, **in** और **assigned** भी न मौजूद कुंजी के लिए त्रुटि 126 देते थे।

### यह भी देखें

[ArrayBase](./arraybase.md), [ArrayLength](./arraylength.md), [Assigned](./assigned.md), [Dim](./dim.md), [Fill](./fill.md), [Map](./map.md), [Redim](./redim.md), [TypeOf](./typeof.md), [Unassign](./unassign.md), [VariableWatch](./variablewatch.md)
