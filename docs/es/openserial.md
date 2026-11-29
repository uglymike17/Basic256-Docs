---
title: "Openserial"
sidebar_label: "Openserial"
---

## OpenSerial (Instrucción)

### Formato

**openserial** [número_de_archivo_abierto](./integerexpressions.md), *nombre_del_puerto*\
**openserial** [número_de_archivo_abierto](./integerexpressions.md), *nombre_del_puerto*, *velocidad_en_baudios*\
**openserial** [número_de_archivo_abierto](./integerexpressions.md), *nombre_del_puerto*, *velocidad_en_baudios*, *bits_de_datos*\
**openserial** [número_de_archivo_abierto](./integerexpressions.md), *nombre_del_puerto*, *velocidad_en_baudios*, *bits_de_datos*, *bits_de_parada*\
**openserial** [número_de_archivo_abierto](./integerexpressions.md), *nombre_del_puerto*, *velocidad_en_baudios*, *bits_de_datos*, *bits_de_parada*, *paridad*\
**openserial** [número_de_archivo_abierto](./integerexpressions.md), *nombre_del_puerto*, *velocidad_en_baudios*, *bits_de_datos*, *bits_de_parada*, *paridad*, *control_de_flujo*\

### Descripción

Esta instrucción abre un puerto serie del ordenador para leer y escribir. Usa la misma numeración de archivos que [open](./open.md) y [openb](./open.md), y la mayoría de las instrucciones de archivos sirven para recibir y enviar datos por un puerto serie.

#### Velocidades en baudios

|                     |                |
|---------------------|----------------|
| 300                 |                |
| 1200                |                |
| 9600                | POR DEFECTO    |
| 19200               |                |
| 38400               |                |
| Hay otras posibles  |                |

#### Bits de datos

|     |             |
|-----|-------------|
| 5   |             |
| 6   |             |
| 7   |             |
| 8   | POR DEFECTO |

#### Bits de parada

|     |             |
|-----|-------------|
| 1   | POR DEFECTO |
| 2   |             |

#### Paridad

|     |                  |             |
|-----|------------------|-------------|
| 0   | Ninguna          | POR DEFECTO |
| 1   | Impar            |             |
| 2   | Par              |             |
| 3   | Espacio (Space)  |             |
| 4   | Marca (Mark)     |             |

#### Control de flujo

|     |           |             |
|-----|-----------|-------------|
| 0   | Ninguno   | POR DEFECTO |
| 1   | Hardware  |             |
| 2   | Software  |             |

### Nota

BASIC256 puede tener hasta 8 archivos abiertos a la vez. Los archivos se numeran de 0 a 7. Abrir un archivo con un número que ya está en uso por otro archivo abierto cierra ese archivo.

### Véase también

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Historial

|         |         |
|---------|---------|
| 1.1.4.0 | Nuevo   |
