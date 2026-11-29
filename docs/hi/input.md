---
title: "Input"
sidebar_label: "Input"
---

## Input (स्टेटमेंट)

### प्रारूप

**input** [संदेश](./expressions.md), [चर](./variables.md)\
**input** [चर](./variables.md)\
**input** [संदेश](./expressions.md), [ऐरे_चर](./arrays.md) \[ [सूचकांक](./integerexpressions.md) \]\
**input** [ऐरे_चर](./arrays.md) \[ [सूचकांक](./integerexpressions.md) \]\
**input** [संदेश](./expressions.md), [ऐरे_चर](./arrays.md) \[ [पंक्ति_सूचकांक](./integerexpressions.md), [स्तंभ_सूचकांक](./integerexpressions.md) \]\
**input** [ऐरे_चर](./arrays.md) \[ [पंक्ति_सूचकांक](./integerexpressions.md), [स्तंभ_सूचकांक](./integerexpressions.md) \]\
**input float** [संदेश](./expressions.md), [चर](./variables.md)\
**input float** [चर](./variables.md)\
**input float** [संदेश](./expressions.md), [ऐरे_चर](./arrays.md) \[ [सूचकांक](./integerexpressions.md) \]\
**input float** [ऐरे_चर](./arrays.md) \[ [सूचकांक](./integerexpressions.md) \]\
**input float** [संदेश](./expressions.md), [ऐरे_चर](./arrays.md) \[ [पंक्ति_सूचकांक](./integerexpressions.md), [स्तंभ_सूचकांक](./integerexpressions.md) \]\
**input float** [ऐरे_चर](./arrays.md) \[ [पंक्ति_सूचकांक](./integerexpressions.md), [स्तंभ_सूचकांक](./integerexpressions.md) \]\
**input integer** [संदेश](./expressions.md), [चर](./variables.md)\
**input integer** [चर](./variables.md)\
**input integer** [संदेश](./expressions.md), [ऐरे_चर](./arrays.md) \[ [सूचकांक](./integerexpressions.md) \]\
**input integer** [ऐरे_चर](./arrays.md) \[ [सूचकांक](./integerexpressions.md) \]\
**input integer** [संदेश](./expressions.md), [ऐरे_चर](./arrays.md) \[ [पंक्ति_सूचकांक](./integerexpressions.md), [स्तंभ_सूचकांक](./integerexpressions.md) \]\
**input integer** [ऐरे_चर](./arrays.md) \[ [पंक्ति_सूचकांक](./integerexpressions.md), [स्तंभ_सूचकांक](./integerexpressions.md) \]\
**input string** [संदेश](./expressions.md), [चर](./variables.md)\
**input string** [चर](./variables.md)\
**input string** [संदेश](./expressions.md), [ऐरे_चर](./arrays.md) \[ [सूचकांक](./integerexpressions.md) \]\
**input string** [ऐरे_चर](./arrays.md) \[ [सूचकांक](./integerexpressions.md) \]\
**input string** [संदेश](./expressions.md), [ऐरे_चर](./arrays.md) \[ [पंक्ति_सूचकांक](./integerexpressions.md), [स्तंभ_सूचकांक](./integerexpressions.md) \]\
**input string** [ऐरे_चर](./arrays.md) \[ [पंक्ति_सूचकांक](./integerexpressions.md), [स्तंभ_सूचकांक](./integerexpressions.md) \]\

### विवरण

उपयोगकर्ता के टेक्स्ट आउटपुट विंडो में एक पंक्ति टेक्स्ट टाइप करने का इंतज़ार करता है। उपयोगकर्ता के Enter या Return कुंजी दबाने पर उसका इनपुट एक [चर](./variables.md) में रख दिया जाता है।\
केवल INPUT इस्तेमाल करने पर, अगर उपयोगकर्ता मान्य संख्या टाइप करता है तो उसे बदलकर पूर्णांक या दशमलव के रूप में रखा जाता है। अगर INPUT टाइप की गई चीज़ को बदल नहीं पाता, तो वह स्ट्रिंग के रूप में सेव होती है।\
INPUT FLOAT, INPUT INTEGER या INPUT STRING लिखकर आप प्रकार रूपांतरण तय कर सकते हैं।\
वैकल्पिक रूप से उपयोगकर्ता को [संदेश](./expressions.md) से इनपुट के लिए कहा जा सकता है।\
ऐरे तत्वों के संदर्भ भी दिए जा सकते हैं।

### यह भी देखें

[Alert](./alert.md), [Confirm](./confirm.md), [Input](./input.md), [Input Float](./input.md), [Input Integer](./input.md), [Input String](./input.md), [Key](./key.md), [Keypressed](./keypressed.md), [Prompt](./prompt.md)

### इतिहास

|  |  |
|----|----|
| 1.99.99.14 | INPUT FLOAT, INPUT INTEGER, INPUT STRING जोड़े गए और INPUT उपयोगकर्ता की प्रविष्टि के अनुसार चर को सही प्रकार (पूर्णांक, दशमलव या स्ट्रिंग) देने लगा। |
