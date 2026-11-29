---
title: "तार्किक ऑपरेटर"
sidebar_label: "तार्किक ऑपरेटर"
---

#### तार्किक ऑपरेटर

तार्किक ऑपरेटर बूलियन (सत्य/असत्य) मानों पर काम करते हैं। ये मान अक्सर [बूलियन स्थिरांकों](./booleanconstants.md) और [तुलना ऑपरेटरों](./comparisonoperators.md) से आते हैं।

| तार्किक ऑपरेटर |                               |         |         |
|----------------|-------------------------------|---------|---------|
| ऑपरेटर         | नाम                           | उदाहरण  | टिप्पणी |
| NOT            | तार्किक निषेध                 | NOT a   |         |
| AND            | तार्किक संयोजन                | a AND b |         |
| OR             | तार्किक वियोजन                | a OR b  |         |
| XOR            | तार्किक अनन्य वियोजन          | a XOR b |         |

##### Not

इसे बूलियन निषेध भी कहते हैं।

|           |       |
|-----------|-------|
| not true  | false |
| not false | true  |

##### And

इसे बूलियन गुणनफल भी कहते हैं।

|                 |       |
|-----------------|-------|
| false and false | false |
| false and true  | false |
| true and false  | false |
| true and true   | true  |

##### Or

इसे बूलियन योग भी कहते हैं।

|                |       |
|----------------|-------|
| false or false | false |
| false or true  | true  |
| true or false  | true  |
| true or true   | true  |

##### Xor

अनन्य या (exclusive or)। “या तो केक रख लो XOR उसे खा लो।”

|                 |       |
|-----------------|-------|
| false xor false | false |
| false xor true  | true  |
| true xor false  | true  |
| true xor true   | false |
