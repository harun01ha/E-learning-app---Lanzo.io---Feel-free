---
slug: ai-steps-costs-and-keys
title: "Añadir pasos de IA: costes del modelo, claves de API y cómo protegerlas"
summary: Cómo añadir un paso de IA a una automatización (clasificar, resumir, redactar), escribir instrucciones que den resultados fiables, calcular el coste y manejar las claves de API con seguridad.
outcome: Tu automatización de práctica tiene un paso de IA con instrucciones claras, un cálculo de coste y una clave guardada con seguridad.
estCostText: Unos pocos dólares de uso de IA para las pruebas
---

::: why
Un paso de IA convierte una automatización simple en algo que puede leer, clasificar y escribir. Eso es lo que quieren decir las empresas cuando piden "automatización con IA". También añade un coste por ejecución y una clave que, si se filtra, permite que desconocidos gasten el dinero del cliente.
:::

## Trabajos que los pasos de IA hacen bien

| Trabajo    | Ejemplo                                                                              |
| ---------- | ------------------------------------------------------------------------------------ |
| Clasificar | Etiquetar cada consulta como Ventas, Soporte, Colaboración o Spam                    |
| Extraer    | Sacar nombre, empresa, presupuesto y fecha límite de un email desordenado            |
| Resumir    | Convertir un email largo de un cliente o la transcripción de una llamada en 3 puntos |
| Redactar   | Escribir una primera respuesta para que una persona la revise y la envíe             |

## Instrucciones que dan resultados fiables

1. **Da un papel y un objetivo:** "Clasificas las consultas de una tostadora de café al por mayor."
2. **Enumera las opciones exactas:** "Responde solo con una palabra: Ventas, Soporte, Colaboración o Spam."
3. **Da ejemplos** de cada categoría.
4. **Di qué hacer cuando no está seguro:** "Si no estás seguro, responde Revisar."
5. **Pide un formato fijo** (una palabra o una lista simple de campos) para que el siguiente paso pueda usarlo.

Prueba con al menos 20 ejemplos que parezcan reales y cuenta los errores antes de ponerlo en marcha.

## Costes

Los proveedores de IA cobran según la cantidad de texto procesado (se cuenta en "tokens"). Los pasos cortos de clasificación suelen costar muy poco por ejecución; los documentos largos y los modelos más potentes cuestan más.

Para calcularlo:

1. Ejecuta el paso 10 veces con entradas típicas.
2. Mira el coste en la página de uso del proveedor de IA.
3. Multiplica por el volumen mensual esperado y añade un margen de seguridad.
4. Dile el cálculo al cliente por escrito y pon un **límite de gasto** en la cuenta del proveedor.

## Claves de API: las reglas de seguridad

- El cliente debería **crear su propia cuenta de proveedor de IA** y su propia clave, para pagar el uso y ser el dueño.
- Guarda las claves solo en la sección de **credenciales** de la herramienta de automatización, nunca en una nota, un email ni un mensaje de chat.
- Pon **límites de gasto** y alertas de uso en la cuenta del proveedor.
- Si una clave pudo filtrarse, **bórrala y crea una nueva** enseguida.

::: callout warning
**Datos del cliente e IA.** Antes de enviar datos de clientes a un proveedor de IA, revisa la configuración de datos del proveedor (por ejemplo, si usa los datos para entrenar) y consigue la aprobación por escrito del cliente. En la UE, la política de privacidad del cliente debe cubrirlo.
:::

## Hazlo, paso a paso

::: step 1. Elige un paso de IA y escribe las instrucciones

1. Elige un trabajo de la tabla, por ejemplo clasificar consultas.
2. Escribe las instrucciones: papel y objetivo, opciones exactas ("Responde solo con una palabra: Ventas, Soporte, Colaboración o Spam"), ejemplos, qué hacer si no está seguro ("responde Revisar") y un formato fijo.
3. Añade el paso de IA a tu automatización de práctica.

**Sabrás que funcionó cuando** tu paso de IA tenga instrucciones con opciones y una respuesta de reserva.
:::

::: step 2. Guarda la clave con seguridad

1. Crea una clave de API en el panel del proveedor de IA.
2. Guárdala en las credenciales o conexiones de la herramienta de automatización, nunca en una hoja, un documento ni un chat.
3. Pon un límite de gasto mensual en la configuración de facturación del proveedor.

**Sabrás que funcionó cuando** la clave esté guardada solo en las credenciales y haya un límite de gasto.
:::

::: step 3. Prueba con 20 ejemplos

1. Ejecuta 20 ejemplos que parezcan reales.
2. Cuenta los errores.
3. Mejora las instrucciones y vuelve a probar.

**Sabrás que funcionó cuando** hayas probado 20 ejemplos y contado los errores.
:::

::: step 4. Calcula el coste

1. Ejecuta el paso 10 veces con entradas típicas.
2. Mira el coste en la página de uso del proveedor.
3. Multiplica por las ejecuciones mensuales esperadas y súmalo a tu presupuesto.

**Sabrás que funcionó cuando** tengas escrito un cálculo de coste mensual.
:::

## Si algo sale mal

- **La IA da respuestas largas:** pide una sola palabra.
- **Se equivoca de categoría a menudo:** añade más ejemplos.
- **Se filtró la clave:** revócala de inmediato y crea una nueva.
- **Los costes son más altos de lo esperado:** usa un modelo más pequeño o menos ejecuciones.

::: checklist Paso de IA añadido

- El paso de IA tiene papel, opciones, ejemplos y una regla para cuando no está seguro
- Probado con 20 ejemplos y errores contados
- Coste mensual calculado
- Clave guardada en las credenciales con un límite de gasto
  :::

::: assignment note Añade clasificación con IA
Añade a la automatización de la lección 2 un paso de IA que clasifique cada mensaje del formulario en categorías y envíe a tu aviso solo los de "Ventas". Anota el porcentaje de aciertos de tus 20 pruebas.
:::
