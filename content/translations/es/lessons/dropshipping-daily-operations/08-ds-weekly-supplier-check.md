---
slug: ds-weekly-supplier-check
title: "La revisión semanal del proveedor"
summary: "Puntúa a tu proveedor cada semana en rapidez, calidad, comunicación y coste, para ver los problemas antes que tus clientes."
outcome: "Tienes una hoja de puntuación del proveedor con fórmulas que funcionan, rellenada una vez, y reglas claras para saber cuándo plantear un problema o cambiar."
estCostText: Gratis
---

::: why
La calidad de un proveedor se va desviando. La preparación se vuelve más lenta en temporada alta, el embalaje se abarata, las respuestas tardan más. Tus clientes lo notan primero y después las reseñas lo muestran. Una puntuación semanal muestra la desviación pronto, cuando todavía puedes arreglarla.
:::

## Antes de empezar

- **Un archivo de Google Sheets o Excel**, el mismo que tu hoja de seguimiento.
- **Los pedidos de la semana pasada**: fecha del pedido, fecha de envío y fecha de entrega. Tu app de dropshipping o una exportación de pedidos de Shopify (Orders, luego Export) los tiene.
- **Tu bandeja de atención al cliente**, para ver las quejas de calidad o de daños.
- **20 minutos**, una vez a la semana.

## Hazlo, paso a paso

::: step 1. Crea la pestaña de puntuación
Añade una pestaña llamada **Puntuación del proveedor**. En la fila 1 escribe estos encabezados, uno por celda de la A a la H: Semana, Pedidos, Días medios de preparación, Días medios de entrega, Quejas, % de defectos, Horas de respuesta, Puntuación.

**Sabrás que funcionó cuando** los ocho encabezados estén en las celdas A1 a H1.
:::

::: step 2. Añade las fórmulas
En la fila 2 escribe la fecha de inicio de la semana en A2 y el número de pedidos en B2. Después:

- F2, tasa de defectos: `=IF(B2=0,"",E2/B2)` y da a F2 formato de porcentaje.
- H2, puntuación: `=IF(B2=0,"",IF(AND(C2<=5,F2<=0.03,G2<=24),5,IF(AND(C2<=7,F2<=0.05,G2<=48),4,IF(AND(C2<=10,F2<=0.08),3,IF(F2<=0.12,2,1)))))`

Si tu hoja usa la coma para los decimales, escribe `;` en lugar de `,` entre las partes de la fórmula.

Los umbrales son una pauta de partida. Ajústalos a los números de tu propia tienda.

**Sabrás que funcionó cuando** al escribir B2 = 80, C2 = 4, E2 = 2, G2 = 12 obtengas F2 = 2.5% y H2 = 5.
:::

::: step 3. Rellena la semana pasada
Cuenta los pedidos de la semana en Shopify. Para los días de preparación, resta la fecha del pedido a la fecha de envío en cada pedido y saca la media. Para los días de entrega, haz lo mismo con la fecha de entrega. Cuenta las quejas de calidad o daños en tu bandeja. Para las horas de respuesta, anota cuánto tardó en contestarte tu último mensaje al proveedor.

**Sabrás que funcionó cuando** la fila 2 tenga un número en cada celda y una puntuación en H2.
:::

::: step 4. Actúa según la puntuación
Usa esta tabla:

| Puntuación | Acción                                                                  |
| ---------- | ----------------------------------------------------------------------- |
| 4 a 5      | Sigue así. Pide un precio mejor cuando el volumen sea estable           |
| 3          | Envía una nota por escrito con los números y pide que lo arreglen       |
| 1 a 2      | Pasa una parte de los pedidos a tu proveedor de reserva                 |

Escribe la acción junto a la puntuación en la columna I.

**Sabrás que funcionó cuando** cada semana con puntuación tenga una acción al lado.
:::

::: step 5. Envía la nota si la puntuación es 3 o menos
Usa palabras sencillas y concretas: "La semana pasada 6 de 80 paquetes tardaron más de 12 días. ¿Pueden revisar por qué? Necesitamos que sea menos de 10 días." Envíala por los mensajes de la plataforma, no por apps de chat, para tener pruebas en caso de reclamaciones.

**Sabrás que funcionó cuando** el mensaje esté enviado y la fecha esté en tu hoja.
:::

::: step 6. Ponlo en la revisión semanal
En tu evento de calendario "Revisión semanal de la tienda", añade la línea "Rellenar Puntuación del proveedor". Haz primero la puntuación y después el resto.

**Sabrás que funcionó cuando** la descripción del evento incluya la puntuación.
:::

## Si algo sale mal

- **Ningún pedido tiene todavía fecha de entrega.** Deja vacíos los días de entrega esta semana y usa solo los días de preparación.
- **El proveedor no responde.** Cuenta igualmente las horas desde tu mensaje. El silencio también es un resultado.
- **Tu puntuación es siempre 5.** Sube los umbrales. Una puntuación que nunca cambia no te dice nada.

::: callout tip
Elogia cuando algo va bien. Los proveedores que se sienten valorados dan mejor servicio en temporada alta.
:::

::: checklist Revisión del proveedor

- Pestaña de puntuación del proveedor creada
- Fórmulas probadas con números de ejemplo
- Semana pasada rellenada
- Reglas de acción escritas
- Añadido a mi revisión semanal
  :::

::: assignment note Mi puntuación del proveedor
Escribe la puntuación de tu proveedor esta semana y lo único que le pediste que mejorara.
:::
