---
slug: digital-product-money
title: "Cómo funciona el dinero: comisiones, reembolsos y números honestos"
summary: A dónde va cada dólar de una venta, por qué los precios bajos necesitan muchos compradores y cómo los reembolsos y los impuestos cambian lo que te queda.
outcome: Sabes calcular lo que te queda de una venta y cuántas ventas al mes necesita de verdad tu objetivo.
estCostText: Gratis
---

::: why
Los vídeos suelen decir "$27 por 13 ventas al día son $10.000 al mes". La cuenta es correcta; la realidad es distinta. La mayoría de los productos nuevos hacen muy pocas ventas al principio. Conocer tus números reales protege tu dinero y tu motivación.
:::

## A dónde va una venta (ejemplo)

Vendes una guía por $27 en el plan gratuito de Payhip a un comprador de EE. UU.

| Concepto                                                       | Importe (ejemplo) |
| -------------------------------------------------------------- | ----------------- |
| Precio                                                         | $27.00            |
| Comisión de Payhip (5 % en el plan gratuito)                   | −$1.35            |
| Procesamiento de tarjeta o PayPal (alrededor de 2,9 % + $0.30) | −$1.08            |
| **Te quedas con**                                              | **unos $24.57**   |

A algunos compradores se les suma encima el impuesto sobre las ventas o el IVA. En Payhip, el IVA digital de la UE y del Reino Unido lo cobra y lo paga Payhip, así que no es tu dinero y no aparece en lo que te llevas.

::: image dp-how-it-works-03-d.png
A dónde va una venta de $27 en el plan gratuito de Payhip. Números de ejemplo.
:::

## Cuándo tiene sentido un plan de pago

El plan Plus de Payhip cuesta $29 al mes y reduce la comisión al 2 %. Eso ahorra el 3 % de las ventas, así que solo se compensa por encima de unos **$970 de ventas al mes** ($29 ÷ 0,03). Hasta entonces, quédate en el plan gratuito.

## Las cuentas de ventas con honestidad

Escribe tu objetivo en ventas al mes, no al día:

- Objetivo: $500 extra al mes
- Te quedas con unos $24.50 por venta
- Necesitas unas **21 ventas al mes**

Ahora hazte la pregunta de verdad: _¿cuántas personas necesitan ver mi producto para conseguir 21 ventas?_ Si compran de 1 a 3 visitantes de cada 100 (un rango de ejemplo, no una promesa), necesitas más o menos de 700 a 2.100 visitantes a la página de tu producto cada mes. Por eso la mayor parte de esta ruta trata de que te encuentren.

## Reembolsos

Algunos compradores pedirán reembolsos. Prepárate:

- Fija una política de reembolsos clara antes de tu primera venta (la fase 8 te muestra cómo).
- En la UE, los compradores normalmente pueden cancelar en 14 días, salvo que hayan aceptado en el pago recibir la descarga de inmediato y perder ese derecho (la fase 2 lo explica).
- Un producto claro y que hace lo que dice la página recibe muy pocas solicitudes de reembolso.

## Hazlo, paso a paso

::: step 1. Crea la hoja de una venta
Abre una hoja de cálculo y llama a una pestaña "Una venta". De A1 a B1 escribe: Concepto, Importe. En A2 escribe "Precio" y en B2 `27`. En A3 "Comisión de plataforma 5 %" y en B3 `=-0.05*B2`. En A4 "Comisión de tarjeta" y en B4 `=-(0.029*B2+0.3)`. En A5 "Me quedo" y en B5 `=SUM(B2:B4)`. Si tu hoja usa coma para los decimales, escribe `;` en lugar de `,` entre las partes de una fórmula.

**Sabrás que funcionó cuando** B5 muestre unos 24,57.
:::

::: step 2. Usa tu propio precio
Cambia B2 por un precio que podrías cobrar. Anota lo que te queda.

**Sabrás que funcionó cuando** conozcas lo que te llevas por venta en dólares.
:::

::: step 3. Calcula tu objetivo de ventas
En A8 escribe "Objetivo al mes" con 500 en B8. En A9 escribe "Ventas necesarias" y en B9 `=ROUNDUP(B8/B5,0)`. Hazlo otra vez con un objetivo de 100.

**Sabrás que funcionó cuando** un objetivo de 500 con un precio de 27 muestre 21 ventas, y 100 muestre 5 ventas.
:::

::: step 4. Calcula los visitantes
En A10 escribe "Visitantes con 1 de cada 100" y en B10 `=B9*100`. En A11 escribe "Visitantes con 3 de cada 100" y en B11 `=ROUNDUP(B9/0.03,0)`.

**Sabrás que funcionó cuando** veas 2.100 y 700 visitantes para 21 ventas.
:::

::: step 5. Revisa el plan Plus
En A13 escribe "Ventas al mes para rentabilizar el plan Plus" y en B13 `=29/0.03`.

**Sabrás que funcionó cuando** B13 muestre unos 967 y puedas decir que te quedarás en el plan gratuito hasta que tus ventas lleguen a eso.
:::

## Si algo sale mal

- **Tus números parecen demasiado pequeños.** Son reales. Sube el precio, añade un segundo producto o trabaja en cómo te encuentra la gente.
- **Las comisiones son distintas en tu plataforma.** Sustituye el 5 % y el 2,9 % + $0.30 por las comisiones que muestre la página de precios de tu plataforma.

::: callout warning
Nunca cuentes ingresos antes de que lleguen. Las plataformas de pago pueden retener dinero a los vendedores nuevos, y los reembolsos y las disputas con la tarjeta salen más tarde. Gasta con el dinero que has recibido, no con ventas que esperas.
:::

::: check Te quedas con unos $24.50 por venta y quieres $500 al mes. ¿Cuántas ventas al mes son?

- [ ] Unas 5 :: Eso son unos $122.
- [x] Unas 21 :: Correcto. Ahora pregunta cuántos visitantes hacen falta.
- [ ] Unas 100 :: Eso serían unos $2,450.
      :::

::: check ¿Cuándo se compensa el plan Plus de $29 de Payhip?

- [ ] Desde la primera venta :: Cuesta más de lo que ahorra con pocas ventas.
- [x] Por encima de unos $970 de ventas al mes :: Correcto. Hasta entonces, quédate en el plan gratuito.
      :::

::: checklist Antes de continuar

- Sé calcular lo que me queda de una venta
- Conozco mi objetivo mensual en número de ventas
- Sé más o menos cuántos visitantes necesita
  :::

::: assignment note Tus números
Elige un precio de ejemplo para tu producto. Con la tabla de arriba, calcula lo que te queda por venta y cuántas ventas al mes alcanzarían un primer objetivo de $100 y después de $500.
:::
