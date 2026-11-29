---
title: "Openserial"
sidebar_label: "Openserial"
---

## OpenSerial (स्टेटमेंट)

### प्रारूप

**openserial** [खुली_फ़ाइल_संख्या](./integerexpressions.md), *पोर्ट_नाम*\
**openserial** [खुली_फ़ाइल_संख्या](./integerexpressions.md), *पोर्ट_नाम*, *बॉड_दर*\
**openserial** [खुली_फ़ाइल_संख्या](./integerexpressions.md), *पोर्ट_नाम*, *बॉड_दर*, *डेटा_बिट*\
**openserial** [खुली_फ़ाइल_संख्या](./integerexpressions.md), *पोर्ट_नाम*, *बॉड_दर*, *डेटा_बिट*, *स्टॉप_बिट*\
**openserial** [खुली_फ़ाइल_संख्या](./integerexpressions.md), *पोर्ट_नाम*, *बॉड_दर*, *डेटा_बिट*, *स्टॉप_बिट*, *पैरिटी*\
**openserial** [खुली_फ़ाइल_संख्या](./integerexpressions.md), *पोर्ट_नाम*, *बॉड_दर*, *डेटा_बिट*, *स्टॉप_बिट*, *पैरिटी*, *प्रवाह_नियंत्रण*\

### विवरण

यह स्टेटमेंट इनपुट और आउटपुट के लिए आपके कंप्यूटर का एक सीरियल पोर्ट खोलता है। यह [open](./open.md) और [openb](./open.md) जैसी ही फ़ाइल संख्याएँ इस्तेमाल करता है, और ज़्यादातर फ़ाइल नियंत्रण स्टेटमेंट सीरियल पोर्ट से डेटा लेने-भेजने के लिए इस्तेमाल हो सकते हैं।

#### बॉड दरें

|                         |          |
|-------------------------|----------|
| 300                     |          |
| 1200                    |          |
| 9600                    | डिफ़ॉल्ट |
| 19200                   |          |
| 38400                   |          |
| दूसरी दरें भी संभव हैं  |          |

#### डेटा बिट

|     |          |
|-----|----------|
| 5   |          |
| 6   |          |
| 7   |          |
| 8   | डिफ़ॉल्ट |

#### स्टॉप बिट

|     |          |
|-----|----------|
| 1   | डिफ़ॉल्ट |
| 2   |          |

#### पैरिटी

|     |                |          |
|-----|----------------|----------|
| 0   | कोई नहीं       | डिफ़ॉल्ट |
| 1   | विषम (Odd)     |          |
| 2   | सम (Even)      |          |
| 3   | Space          |          |
| 4   | Mark           |          |

#### प्रवाह नियंत्रण

|     |                     |          |
|-----|---------------------|----------|
| 0   | कोई नहीं            | डिफ़ॉल्ट |
| 1   | हार्डवेयर           |          |
| 2   | सॉफ़्टवेयर          |          |

### नोट

BASIC256 में एक साथ 8 तक फ़ाइलें खुली रह सकती हैं। फ़ाइलें 0 से 7 तक क्रमांकित होती हैं। किसी संख्या पर फ़ाइल खोलने पर, अगर उस संख्या पर पहले से कोई फ़ाइल खुली है, तो वह बंद हो जाती है।

### यह भी देखें

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### इतिहास

|         |      |
|---------|------|
| 1.1.4.0 | नया  |
