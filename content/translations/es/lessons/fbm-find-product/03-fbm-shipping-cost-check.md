---
slug: fbm-shipping-cost-check
title: "La comprobación del coste de envío: peso, tamaño y zonas antes de elegir"
summary: Calcula cuánto costará enviar cada idea con calculadoras reales de transportistas, peso volumétrico y una zona lejana, y compáralo con la tarifa de FBA.
outcome: Cada una de tus mejores ideas tiene en tu hoja un tamaño estimado una vez empaquetada, un peso facturable, un precio de etiqueta y una tarifa de FBA.
estCostText: Gratis
---

::: why
El envío suele ser tu mayor coste después del propio producto, y lo decide la caja, no el producto. Dos ideas con el mismo precio pueden tener beneficios muy distintos cuando sabes lo que cuesta enviar cada una al otro lado del país.
:::

## Tres cosas fijan el precio

1. **Peso facturable:** el mayor entre el peso real y el **peso volumétrico** de la caja ya empaquetada.
2. **Zona:** lo lejos que viaja el paquete. En el territorio continental de EE. UU., las zonas van de 1 (cerca) a 8 (al otro lado del país).
3. **Servicio:** el terrestre es el más barato; los servicios más rápidos cuestan más.

## Peso volumétrico en 2026

Los transportistas cobran las cajas grandes y ligeras como si pesaran más:

**Peso volumétrico (lb) = largo × ancho × alto (pulgadas) ÷ divisor**

| Transportista | Divisor                                                        | Cuándo se aplica                                         |
| ------------- | -------------------------------------------------------------- | -------------------------------------------------------- |
| USPS          | **139** desde el 12 de julio de 2026 (antes 166)               | Paquetes de más de 1 pie cúbico (1.728 pulgadas cúbicas) |
| UPS           | 139 para tarifas diarias, 166 para tarifas de venta al público | Todos los paquetes                                       |

USPS también redondea ahora cada lado **hacia arriba** a la siguiente pulgada entera, así que un lado de 14,1 pulgadas cuenta como 15.

**Ejemplo** (inventado para mostrar el método): un juego de utensilios de cocina pesa 11 lb empaquetado, en una caja de 16 × 12 × 10 pulgadas. Volumen: 1.920 pulgadas cúbicas, más de 1 pie cúbico. Peso volumétrico: 1.920 ÷ 139 = 13,8, así que se factura como **14 lb**, no 11. Una caja de 15 × 12 × 9 (1.620 pulgadas cúbicas) estaría por debajo de 1 pie cúbico, así que USPS facturaría las 11 lb reales.

## Tu comprobación, para cada idea

1. **Calcula a ojo el tamaño y el peso empaquetados.** Usa el anuncio de un producto similar (Amazon muestra el peso y el tamaño del artículo) y suma aproximadamente 1 pulgada por lado y algo de peso por el embalaje.
2. **Calcula el peso facturable** con la fórmula de arriba.
3. **Consigue un precio de etiqueta** en la calculadora online del transportista (USPS, UPS) con tu código postal hacia una zona lejana, por ejemplo de la costa este a California.
4. **Consigue la tarifa de FBA** para el mismo tamaño y peso en la **Revenue Calculator** (Calculadora de ingresos) de Amazon.
5. **Pon ambas en tu hoja de beneficios** (pestañas FBM y FBA).

| Idea | Tamaño empaquetado | Peso real | Peso facturable | Etiqueta, zona lejana | Tarifa FBA |
| ---- | ------------------ | --------- | --------------- | --------------------- | ---------- |
|      |                    |           |                 |                       |            |

## Hazlo paso a paso

::: step 1. Crea la pestaña de envío
En tu hoja añade una pestaña llamada "Envío". En la fila 1 escribe: Idea, Largo, Ancho, Alto, Peso real (lb), Volumen, Peso facturable, Etiqueta zona lejana, Tarifa FBA, Diferencia. Escribe el primer ejemplo en la fila 2: `Juego de cocina`, 16, 12, 10, 11.

**Sabrás que funcionó cuando** la fila 2 tenga el nombre y los cuatro números.
:::

::: step 2. Añade las fórmulas
En F2 escribe `=ROUNDUP(B2,0)*ROUNDUP(C2,0)*ROUNDUP(D2,0)`. En G2 escribe `=IF(F2>1728,MAX(E2,ROUNDUP(F2/139,0)),E2)`. En J2 escribe `=I2-H2` (la tarifa de FBA menos tu etiqueta: un número positivo significa que enviar con FBM es más barato). Si tu hoja usa coma para los decimales, escribe `;` en lugar de `,` entre las partes de una fórmula.

**Sabrás que funcionó cuando** F2 muestre 1.920 y G2 muestre 14 en el ejemplo del juego de cocina.
:::

::: step 3. Prueba el límite
Añade una segunda fila con 15, 12, 9 y 11 lb. Comprueba el resultado.

**Sabrás que funcionó cuando** F3 muestre 1.620 y G3 muestre 11, porque la caja está por debajo de 1 pie cúbico, es decir, 1.728 pulgadas cúbicas.
:::

::: step 4. Consigue un precio real de etiqueta
Elige tu mejor idea. Calcula el tamaño empaquetado (producto más 1 pulgada por lado) y el peso. Abre la web de USPS o UPS y usa su calculadora de precios online: escribe un código postal cercano a ti como origen y un código postal al otro lado del país como destino, y luego introduce el tamaño y el peso. Escribe en H el precio terrestre más barato.

**Sabrás que funcionó cuando** H tenga un precio para una zona lejana, no para tu propia ciudad.
:::

::: step 5. Consigue la tarifa de FBA y termina la tabla
Abre la Revenue Calculator de Amazon (la usaste en la victoria rápida), busca un producto similar y escribe en I su tarifa de Amazon Fulfillment. Repite los pasos 4 y 5 con tus 5 mejores ideas.

**Sabrás que funcionó cuando** cinco filas tengan un precio de etiqueta, una tarifa de FBA y una diferencia, y puedas nombrar la idea con la mayor diferencia.
:::

## Si algo sale mal

- **La calculadora del transportista no acepta tu tamaño.** Redondea cada lado hacia arriba a una pulgada entera y prueba otra vez.
- **Una etiqueta cuesta más que la tarifa de FBA en todas las ideas.** Entonces FBM no encaja con estos productos. Prueba con ideas más pesadas o voluminosas, o pasa a FBA.
- **No sabes el peso empaquetado.** Pesa en casa un artículo similar y suma entre un 5 y un 10 por ciento por la caja.

::: callout tip
Las etiquetas compradas con Buy Shipping de Amazon o con una app de envíos suelen ser más baratas que el precio de venta al público de la web del transportista. Para esta comprobación valen los precios al público: si la idea funciona así, funcionará mejor después.
:::

::: callout mistake
No calcules el envío a la zona de al lado. Tus compradores estarán por todo el país, así que planifica con una zona lejana y trata los pedidos cercanos como un extra.
:::

::: check Un producto de 11 lb se envía en una caja grande con un peso volumétrico de 14 lb. ¿Qué te facturan?

- [ ] 11 lb :: Los transportistas cobran el mayor de los dos.
- [x] 14 lb :: Correcto. Una caja algo más pequeña puede ahorrarte dinero en cada pedido.
      :::

::: check ¿Qué fija el precio de la etiqueta?

- [ ] Solo el peso del producto :: También importan la caja y la distancia.
- [x] El peso facturable, la zona (distancia) y el servicio :: Correcto. El envío lo decide la caja, no solo el producto.
      :::

::: checklist Mi comprobación de envío

- Estimé el tamaño y el peso empaquetados de cada una de mis mejores ideas
- Calculé el peso facturable con el divisor correcto
- Conseguí un precio de etiqueta para zona lejana de cada una
- Conseguí la tarifa de FBA de cada una en la Revenue Calculator
- Ambos están en mi hoja de beneficios
  :::

::: assignment note Mi tabla de envío
Pega tu tabla con tus 5 mejores ideas y escribe cuál tiene la mayor diferencia a favor de FBM.
:::
