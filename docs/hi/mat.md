---
title: "Mat"
sidebar_label: "Mat"
---

## Mat Add, Mat Sub, Mat Mul, Mat Trn, Mat Inv (स्टेटमेंट)

### प्रारूप

**mat add** [गंतव्य](./variables.md) = [मैट्रिक्सA](./arrays.md) + [मैट्रिक्सB](./arrays.md)\
**mat add** [गंतव्य](./variables.md) = [मैट्रिक्सA](./arrays.md) + [संख्या](./numericexpressions.md)\
**mat sub** [गंतव्य](./variables.md) = [मैट्रिक्सA](./arrays.md) - [मैट्रिक्सB](./arrays.md)\
**mat sub** [गंतव्य](./variables.md) = [मैट्रिक्सA](./arrays.md) - [संख्या](./numericexpressions.md)\
**mat mul** [गंतव्य](./variables.md) = [मैट्रिक्सA](./arrays.md) \* [मैट्रिक्सB](./arrays.md)\
**mat mul** [गंतव्य](./variables.md) = [मैट्रिक्सA](./arrays.md) \* [संख्या](./numericexpressions.md)\
**mat trn** [गंतव्य](./variables.md) = [मैट्रिक्सA](./arrays.md)\
**mat inv** [गंतव्य](./variables.md) = [मैट्रिक्सA](./arrays.md)

स्टेटमेंट के नाम में स्पेस वैकल्पिक है, इसलिए **matadd** और **mat add** एक ही स्टेटमेंट हैं।

### विवरण

**mat** स्टेटमेंट एक साथ पूरे [ऐरे](./arrays.md) पर अंकगणित करते हैं। ये कोई नया प्रकार का चर नहीं हैं — मैट्रिक्स साधारण BASIC-256 ऐरे हैं, जो [Dim](./dim.md) से बनते हैं और किसी भी दूसरे ऐरे की तरह वर्ग कोष्ठकों से पढ़े जाते हैं।

ऐरे को **पंक्तियाँ गुणा स्तंभ** के रूप में पढ़ा जाता है, जैसा [Dim](./dim.md) लिखता है। इसलिए

    dim Position(200,2)

200 पंक्तियों और 2 स्तंभों वाला मैट्रिक्स है:

    x1    y1
    x2    y2
    ...
    x200  y200

[a\[?,\]](./arraylength.md) पंक्तियों की संख्या देता है और [a\[,?\]](./arraylength.md) स्तंभों की। एक-आयामी ऐरे, **dim** a(10), दस स्तंभों वाली एक पंक्ति गिना जाता है।

गंतव्य का पहले से मौजूद होना या सही आकार का होना ज़रूरी नहीं — उसे उत्तर का आकार मिल जाता है। गंतव्य स्रोतों में से एक भी हो सकता है, इसलिए **mat add** Position = Position + Velocity अनुमत है और वही करता है जो कहता है।

पूर्ण संख्याएँ पूर्ण ही रहती हैं। पूर्णांकों के दो मैट्रिक्स जोड़ने से पूर्णांकों का मैट्रिक्स मिलता है, ठीक वैसे जैसे दो अकेले मानों के लिए **a + b**, और किसी भी मैट्रिक्स में कहीं भी भिन्न हो तो उत्तर भिन्न होता है। एकमात्र अपवाद **mat inv** है, जिसका उत्तर हमेशा दशमलव संख्या होता है।

#### Mat Add और Mat Sub

तत्व-दर-तत्व जोड़ते या घटाते हैं। दोनों मैट्रिक्स में पंक्तियों और स्तंभों की संख्या बराबर होनी चाहिए।

    mat add C = A + B

|                 |     |                   |     |                   |
|-----------------|-----|-------------------|-----|-------------------|
| A =             |     | B =               |     | C =               |
| 1&nbsp;&nbsp;2  |  +  | 10&nbsp;&nbsp;20  |  =  | 11&nbsp;&nbsp;22  |
| 3&nbsp;&nbsp;4  |     | 30&nbsp;&nbsp;40  |     | 33&nbsp;&nbsp;44  |

जहाँ दूसरा ऑपरेंड मैट्रिक्स के बजाय एक अकेली संख्या है, वहाँ वह संख्या हर तत्व में जोड़ी (या उससे घटाई) जाती है।

    mat add C = A + 100
    mat sub C = A - offset

#### Mat Mul

**mat mul** गणितज्ञों वाला मैट्रिक्स गुणनफल है, तत्व-दर-तत्व गुणा नहीं। पहले मैट्रिक्स में उतने स्तंभ होने चाहिए जितनी दूसरे में पंक्तियाँ, और उत्तर में पहले की पंक्तियाँ और दूसरे के स्तंभ होते हैं।

    mat mul C = A * B

|                 |     |                 |     |                   |
|-----------------|-----|-----------------|-----|-------------------|
| A =             |  \* | B =             |  =  | C =               |
| 1&nbsp;&nbsp;2  |     | 5&nbsp;&nbsp;6  |     | 19&nbsp;&nbsp;22  |
| 3&nbsp;&nbsp;4  |     | 7&nbsp;&nbsp;8  |     | 43&nbsp;&nbsp;50  |

वेक्टर बस एक स्तंभ वाला मैट्रिक्स है, इसलिए 3 गुणा 3 मैट्रिक्स को 3 गुणा 1 वेक्टर से गुणा करने पर 3 गुणा 1 वेक्टर मिलता है।

जहाँ दूसरा ऑपरेंड एक अकेली संख्या है, वहाँ हर तत्व उससे गुणा होता है।

    mat mul C = A * 2

#### Mat Trn

ट्रांसपोज़। उत्तर की पंक्ति r स्तंभ c स्रोत की पंक्ति c स्तंभ r है, इसलिए n गुणा m मैट्रिक्स m गुणा n बन जाता है।

    mat trn T = Position

|                 |     |                          |
|-----------------|-----|--------------------------|
| Position =      |     | T =                      |
| 1&nbsp;&nbsp;2  |     | 1&nbsp;&nbsp;3&nbsp;&nbsp;5 |
| 3&nbsp;&nbsp;4  |     | 2&nbsp;&nbsp;4&nbsp;&nbsp;6 |
| 5&nbsp;&nbsp;6  |     |                          |

#### Mat Inv

वर्ग मैट्रिक्स का व्युत्क्रम (inverse) — वह मैट्रिक्स जिसे मूल से गुणा करने पर इकाई मैट्रिक्स मिलता है। इसे आंशिक पिवटिंग वाले गॉसियन एलिमिनेशन से निकाला जाता है, इसलिए यह उतना सटीक है जितना दशमलव अंकगणित अनुमति देता है।

    mat inv Inverse = Transformation

मैट्रिक्स वर्ग होना चाहिए, और सिंगुलर नहीं होना चाहिए। सिंगुलर मैट्रिक्स (जिसका व्युत्क्रम नहीं होता) अर्थहीन संख्याओं से भरने के बजाय त्रुटि के रूप में बताया जाता है।

### त्रुटियाँ

|                                                             |                                                    |
|-------------------------------------------------------------|----------------------------------------------------|
| दोनों मैट्रिक्स की पंक्तियाँ और स्तंभ बराबर नहीं हैं        | **mat add**, **mat sub**                            |
| पहले मैट्रिक्स के स्तंभों की संख्या दूसरे की पंक्तियों से अलग है | **mat mul**                                     |
| मैट्रिक्स वर्ग नहीं है                                      | **mat inv**                                        |
| मैट्रिक्स सिंगुलर है और उसका व्युत्क्रम नहीं है             | **mat inv**                                        |
| कोई स्रोत ऐरे के बजाय एक अकेला मान है                       | सभी                                                |
| किसी स्रोत के किसी तत्व को कभी मान नहीं दिया गया            | सभी                                                |

इन सभी को [Try/Catch](./try.md) या [OnError](./onerror.md) से पकड़ा जा सकता है।

### उदाहरण

    dim A(2,2)
    A[0,0] = 1 : A[0,1] = 2
    A[1,0] = 3 : A[1,1] = 4

    dim B(2,2)
    B[0,0] = 5 : B[0,1] = 6
    B[1,0] = 7 : B[1,1] = 8

    mat add C = A + B
    print "A + B     " + C[0,0] + " " + C[0,1] + " " + C[1,0] + " " + C[1,1]

    mat sub C = B - A
    print "B - A     " + C[0,0] + " " + C[0,1] + " " + C[1,0] + " " + C[1,1]

    mat mul C = A * B
    print "A * B     " + C[0,0] + " " + C[0,1] + " " + C[1,0] + " " + C[1,1]

    mat mul C = A * 10
    print "A * 10    " + C[0,0] + " " + C[0,1] + " " + C[1,0] + " " + C[1,1]

    mat trn C = A
    print "transpose " + C[0,0] + " " + C[0,1] + " " + C[1,0] + " " + C[1,1]

    mat inv C = A
    print "inverse   " + C[0,0] + " " + C[0,1] + " " + C[1,0] + " " + C[1,1]

    mat mul C = A * C
    print "A * A-1   " + C[0,0] + " " + C[0,1] + " " + C[1,0] + " " + C[1,1]

आउटपुट:

    A + B     6 8 10 12
    B - A     4 4 4 4
    A * B     19 22 43 50
    A * 10    10 20 30 40
    transpose 1 3 2 4
    inverse   -2.0 1.0 1.5 -0.5
    A * A-1   1.0 0.0 0.0 1.0

### उदाहरण - एक कण प्रणाली

**mat** इसी के लिए है। दो सौ कण दो मैट्रिक्सों में रखे गए हैं, हर कण की एक पंक्ति: Position में x और y, Velocity में dx और dy, और Acceleration में हर एक पर लगने वाला बल। सभी दो सौ कणों का पूरा भौतिकी चरण दो स्टेटमेंट है, और उसमें कोई [For](./for.md) लूप नहीं है। फ़्रेम में बचा एकमात्र लूप बनाने वाला है।

    N = 200
    W = 500
    H = 500
    R = 2

    graphsize W, H
    fastgraphics

    dim Position(N,2)
    dim Velocity(N,2)
    for i = 0 to N-1
       Position[i,0] = int(rand * W)
       Position[i,1] = int(rand * H)
       Velocity[i,0] = rand * 10 - 5
       Velocity[i,1] = rand * 10 - 5
    next i

    # गुरुत्व, हर कण पर एक बल के रूप में
    dim Acceleration(N,2)
    for i = 0 to N-1
       Acceleration[i,0] = 0
       Acceleration[i,1] = 0.06
    next i

    # एक रूपांतरण मैट्रिक्स जो दिशा को 3 डिग्री घुमाता है, और
    # वह मैट्रिक्स जो इसे वापस करता है
    ANGLE = radians(3)
    dim Spin(2,2)
    Spin[0,0] = cos(ANGLE)  : Spin[0,1] = sin(ANGLE)
    Spin[1,0] = -sin(ANGLE) : Spin[1,1] = cos(ANGLE)
    dim Unspin(2,2)
    mat inv Unspin = Spin

    frame = 0
    while true

       # भौतिकी: 200 कण, दो स्टेटमेंट, कोई लूप नहीं
       mat add Velocity = Velocity + Acceleration
       mat add Position = Position + Velocity

       # और एक मैट्रिक्स गुणा सभी 200 दिशाओं को एक साथ घुमाता है
       swirl = frame % 300
       if swirl < 40 then mat mul Velocity = Velocity * Spin
       if swirl >= 150 and swirl < 190 then mat mul Velocity = Velocity * Unspin

       # उछाल के लिए हर कण का अलग उत्तर चाहिए, जो मैट्रिक्स संक्रिया
       # नहीं दे सकती -- पर उसमें बचता केवल एक जाँच और चिह्न-परिवर्तन है
       for i = 0 to N-1
          if Position[i,0] < R then Position[i,0] = R : Velocity[i,0] = abs(Velocity[i,0])
          if Position[i,0] > W-R then Position[i,0] = W-R : Velocity[i,0] = -abs(Velocity[i,0])
          if Position[i,1] < R then Position[i,1] = R : Velocity[i,1] = abs(Velocity[i,1])
          if Position[i,1] > H-R then Position[i,1] = H-R : Velocity[i,1] = -abs(Velocity[i,1]) * 0.92
       next i

       clg
       color rgb(40,120,255)
       for i = 0 to N-1
          circle Position[i,0], Position[i,1], R
       next i
       refresh

       frame = frame + 1
       pause 0.01
    end while

यह बनाता है:\
![Mat](@site/static/img/wiki/mat.png)

बात यह नहीं कि प्रोग्राम छोटा है। बात यह है कि अंकगणित एक-एक इंटरप्रेट होने वाले स्टेटमेंट के बजाय BASIC-256 के अंदर होता है, इसलिए वही दो पंक्तियाँ दो सौ कणों के लिए भी लगभग उतना ही समय लेती हैं जितना दो हज़ार के लिए। Acceleration की हर पंक्ति को अलग मान दें तो हर कण पर अपना बल होगा, लूप में कोई बदलाव किए बिना।

यह प्रोग्राम BASIC-256 के साथ **Examples/Simulations/MatrixParticles.kbs** के रूप में आता है।

### यह भी देखें

[ArrayBase](./arraybase.md), [ऐरे की लंबाई](./arraylength.md), [ऐरे](./arrays.md), [Cross](./cross.md), [Dim](./dim.md), [Dot](./dot.md), [Norm](./norm.md), [OnError](./onerror.md), [Redim](./redim.md), [Try](./try.md), [Unit](./unit.md), [वेक्टर ऑपरेटर](./vectoroperators.md)

### इतिहास

|         |                |
|---------|----------------|
| 2.1.2   | इस संस्करण में नया |
