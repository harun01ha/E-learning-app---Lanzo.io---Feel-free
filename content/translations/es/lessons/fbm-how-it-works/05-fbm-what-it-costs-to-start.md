---
slug: fbm-what-it-costs-to-start
title: "Lo que cuesta empezar: un primer presupuesto FBM y tu regla de parada"
summary: Crea un presupuesto de inicio para FBM, desde las muestras hasta los materiales de envío y los anuncios de lanzamiento, añade un colchón y fija la regla de parada que protege tu dinero.
outcome: Tienes un presupuesto de inicio FBM por escrito, un colchón y un máximo que no vas a superar, comparado con el dinero que puedes permitirte perder.
estCostText: Gratis (Google Sheets o Excel)
---

::: why
La mayoría de la gente que se queda sin dinero no gastó de más en stock. Se olvidó de los pequeños costes que lo rodean, o siguió gastando después de que una prueba claramente no funcionaba. Un presupuesto por escrito con un máximo firme evita las dos cosas.
:::

## El presupuesto de ejemplo

El mismo producto de ejemplo de la lección anterior, con un primer pedido de 400 unidades. **Todos los precios de producto, transporte, servicios y materiales son ejemplos**; los precios de Amazon, USPTO y GS1 son precios reales de 2026.

| Concepto                              | Coste de ejemplo | Notas                                                                                                           |
| ------------------------------------- | ---------------- | --------------------------------------------------------------------------------------------------------------- |
| Muestras de 3 proveedores             | $150             | Unos $50 cada una con envío exprés                                                                              |
| Primer pedido: 400 unidades × $2.80   | $1,120           | Muchas fábricas aceptan de 300 a 500 unidades para un primer pedido                                             |
| Transporte y aranceles hasta tu casa  | $560             | Depende del tamaño, de si es por aire o por mar y de los aranceles (fase "Recibe tu stock y organiza el envío") |
| Inspección de calidad                 | $300             | Una revisión en la fábrica antes de pagar el resto                                                              |
| Código de barras (un GTIN de GS1 US)  | $30              | Pago único, sin renovación                                                                                      |
| Fotos del producto                    | $200             | O menos si aprendes a hacerlas tú                                                                               |
| Diseño del embalaje y la etiqueta     | $100             | Pueden ser $0 con herramientas gratuitas                                                                        |
| Solicitud de marca (USPTO, una clase) | $350             | Hace falta para Brand Registry                                                                                  |
| Plan Professional, 3 meses            | $120             | $39.99 al mes                                                                                                   |
| Materiales de envío para 100 pedidos  | $60              | Sobres, cinta, papel de etiqueta                                                                                |
| Estanterías y una báscula postal      | $100             | Sáltate lo que ya tengas                                                                                        |
| Anuncios de lanzamiento               | $750             | Un poco más que con FBA, porque no hay insignia Prime                                                           |
| **Subtotal**                          | **$3,840**       |                                                                                                                 |
| Colchón, 10 %                         | $384             | Para sorpresas: una segunda muestra, una subida de precio, un paquete dañado                                    |
| **Total**                             | **unos $4,225**  |                                                                                                                 |

Las etiquetas de envío no están en el presupuesto porque cada una se paga con la venta que envía. Aun así, ten en tu cuenta dinero para al menos un mes de etiquetas.

## Hazlo paso a paso

::: step 1. Copia la tabla
Abre tu hoja y añade una pestaña llamada "Presupuesto de inicio". En A1 a C1 escribe: Concepto, Coste de ejemplo, Mi coste. Copia los 12 nombres de concepto de la tabla en A2 a A13 y los costes de ejemplo en B2 a B13 (solo números, sin signos de dólar).

**Sabrás que funcionó cuando** haya 12 filas rellenas y la columna B contenga números.
:::

::: step 2. Añade los totales con fórmulas
En A14 escribe "Subtotal" y en B14 `=SUM(B2:B13)`. En A15 escribe "Colchón 10 %" y en B15 `=ROUND(B14*0.1,0)`. En A16 escribe "Total" y en B16 `=B14+B15`. Haz lo mismo en la columna C con tus propios números.

Si tu hoja usa la coma para los decimales, escribe `;` en lugar de `,` entre las partes de la fórmula.

**Sabrás que funcionó cuando** B14 muestre 3,840, B15 muestre 384 y B16 muestre 4,224 (la lección redondea a unos $4,225).
:::

::: step 3. Pon tus propios precios
En las próximas lecciones, sustituye los precios de ejemplo de la columna C por presupuestos reales. Por ahora escribe una primera estimación para cada línea, y escribe "estimado" o "presupuesto" en la columna D para ver qué sigue siendo una estimación. Escribe 0 en lo que ya tengas.

**Sabrás que funcionó cuando** cada fila de la columna C tenga un número y la columna D diga "estimado" o "presupuesto".
:::

::: step 4. Escribe tu límite y compara
En A18 escribe "Dinero que puedo permitirme perder" y pon tu número en B18. En A19 escribe "¿Basta?" y en B19 `=IF(C16<=B18,"Sí","No")`.

**Sabrás que funcionó cuando** B19 muestre Sí o No. Si muestra No, cambia el producto, el número de unidades o tu plan antes de gastar.
:::

::: step 5. Escribe la regla de parada
Debajo de la tabla escribe dos líneas: "Máximo: " y el número de C16, y "Punto de revisión: cuando se gasten mis anuncios de lanzamiento". Guarda la hoja.

**Sabrás que funcionó cuando** las dos líneas estén escritas en la pestaña y podrías enseñárselas a un amigo.
:::

## Si algo sale mal

- **El total está muy por encima de lo que puedes permitirte.** Reduce las unidades al mínimo de la fábrica, elige un producto más barato o ahorra más tiempo. No uses crédito para tapar la diferencia.
- **Todavía no puedes poner precio a una línea.** Deja el número de ejemplo y márcalo como "estimado". Una estimación en la hoja es mejor que un hueco.
- **SUM muestra 0.** Puede que tus números estén guardados como texto. Vuelve a escribirlos sin símbolos.

::: callout tip
Comparado con FBA, te ahorras los costes de recepción, preparación y almacenamiento de Amazon, pero pagas materiales de envío y probablemente más anuncios. Para un producto pequeño y ligero, los presupuestos de inicio acaban siendo parecidos. La diferencia real está en el beneficio por unidad, que calculaste en la lección anterior.
:::

## Créditos

Los New Seller Incentives (incentivos para vendedores nuevos) de Amazon ofrecen créditos con plazo limitado, como créditos de anuncios y un crédito de Vine una vez que estás en Brand Registry. Algunos están ligados a FBA, así que comprueba cuáles valen para una oferta enviada por el vendedor antes de contar con ellos. Tómalos como un extra, nunca como parte del presupuesto.

## Crea tu propio presupuesto

1. Copia la tabla en una pestaña llamada "Presupuesto de inicio".
2. Sustituye cada precio de ejemplo por el tuyo según consigas presupuestos en las fases desde "Encuentra un proveedor" hasta "Recibe tu stock y organiza el envío".
3. Mantén el colchón del 10 %. Siempre.
4. Escribe debajo del total el dinero que puedes permitirte perder: una cantidad que no tocaría tu alquiler, tus facturas ni tus ahorros si desapareciera.

::: callout warning
Si tu total es **mayor** que el dinero que puedes permitirte perder, no empieces todavía. Pide menos unidades (sin bajar de lo que acepta la fábrica), elige un producto más barato o ahorra más tiempo. No tapes la diferencia con crédito.
:::

## Tu regla de parada

Antes de gastar nada, escribe dos números:

- **Tu máximo.** Lo máximo que vas a gastar en este primer producto, incluyendo arreglos y reposiciones. Nuestra pauta: tu presupuesto total más el colchón, ni un dólar más.
- **Tu punto de revisión.** Cuando se hayan gastado tus anuncios de lanzamiento (fase "Lanza tu producto"), decides: seguir, cambiar o parar. Ni más stock ni más anuncios antes de eso.

::: callout mistake
No pidas 2,000 unidades para conseguir un precio por unidad más bajo. Con FBM estarán todas en tu casa. Pide poco, demuestra que se vende y luego pide más.
:::

::: check ¿Qué costes añade un presupuesto FBM que FBA no tiene?

- [ ] Una marca y un código de barras :: Las dos rutas los necesitan.
- [x] Materiales de envío, estanterías y una báscula :: Correcto. Y un poco más para anuncios de lanzamiento sin Prime.
      :::

::: check Tu prueba claramente no funciona. ¿Qué hace el máximo firme del presupuesto?

- [ ] Nada, sigues hasta que funcione :: Así es como la gente se queda sin dinero.
- [x] Te dice cuándo dejar de gastar :: Correcto. Un presupuesto por escrito con un máximo firme te protege.
      :::

::: checklist Mi presupuesto de inicio

- Mi pestaña "Presupuesto de inicio" tiene todas las líneas, incluido el colchón del 10 %
- Escribí el dinero que puedo permitirme perder debajo del total
- Mi total es menor que ese dinero, o he decidido no empezar todavía
- Escribí mi máximo y mi punto de revisión
  :::

::: assignment note Mi presupuesto y mi regla de parada
Escribe el total de tu presupuesto, el dinero que puedes permitirte perder, tu máximo y tu punto de revisión. Luego escribe tu decisión: adelante, o todavía no.
:::
