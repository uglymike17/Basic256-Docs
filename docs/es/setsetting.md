---
title: "Setsetting"
sidebar_label: "Setsetting"
---

## SetSetting (Instrucción)

### Formato

**setsetting** [nombre_del_programa](./stringexpressions.md), [nombre_de_la_clave](./stringexpressions.md), [expresión_cadena](./stringexpressions.md)\
**setsetting** ( [nombre_del_programa](./stringexpressions.md), [nombre_de_la_clave](./stringexpressions.md), [expresión_cadena](./stringexpressions.md) )

### Descripción

Guarda una [expresión_cadena](./stringexpressions.md) en el registro del sistema (o en otro almacenamiento persistente). [nombre_del_programa](./stringexpressions.md) y [nombre_de_la_clave](./stringexpressions.md) sirven para clasificar los ajustes y para asegurarse de que se leen cuando hace falta y no los cambia por accidente otro programa.

El valor guardado estará disponible para otros programas de BASIC-256 y debería seguir disponible durante mucho tiempo.

Esta instrucción puede estar desactivada por posibles problemas de seguridad del sistema. Su disponibilidad se configura en el IDE en el menú Editar\>Preferencias.

### Ejemplo

    setsetting "thisprogram", "testsetting", "value of setting"
    print getsetting("thisprogram", "testsetting")

mostrará

    value of setting

### Véase también

[GetSetting](./getsetting.md)

### Historial

|          |                        |
|----------|------------------------|
| 0.9.6.38 | Nuevo en esta versión  |
