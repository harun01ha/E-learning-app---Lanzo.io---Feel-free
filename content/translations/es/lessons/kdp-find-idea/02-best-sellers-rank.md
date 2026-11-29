---
slug: kdp-best-sellers-rank
title: "Best Sellers Rank: qué te dice y qué no"
summary: Aprende a leer el Best Sellers Rank (BSR) de un libro, a usarlo para comprobar si un tipo de libro se vende y cuáles son sus límites.
outcome: Puedes usar el BSR para juzgar si los libros parecidos se venden, sin fiarte demasiado de él.
estCostText: Gratis
---

::: why
El BSR es el único número gratuito que muestra Amazon y que da una pista sobre las ventas. Bien leído, evita que hagas un libro que nadie compra. Mal leído, te hace perseguir números que cambian cada día.
:::

## Dónde encontrarlo

Ya lo encontraste en tu victoria rápida: en la página de un libro, bajo **Product details** (Detalles del producto), el **Best Sellers Rank**. El primer número es el puesto entre todos los libros de esa tienda, los demás son puestos en categorías más pequeñas, y **cuanto más bajo, mejor**.

## Cómo lo describe Amazon

- El ranking compara la **actividad de los clientes de un libro con la de otros libros**. Las ventas recientes cuentan más, pero el historial también cuenta.
- Se actualiza **al menos una vez al día**, y los cambios pueden tardar hasta dos días en verse.
- **Cada formato tiene su propio ranking**: el ebook, el libro de tapa blanda y el de tapa dura del mismo libro son distintos.
- Amazon dice que el ranking **no es una forma precisa de seguir las ventas** ni de comparar libros de categorías distintas.

## Cómo usarlo en la investigación (nuestras pautas)

Mira los **10 a 20 primeros resultados** de una búsqueda, sin contar los anuncios. Para Amazon.com, en "Books" (Libros):

| Rango de BSR        | Significado aproximado                                       |
| ------------------- | ------------------------------------------------------------ |
| Menos de 50.000     | Se vende con regularidad, probablemente varias copias al día |
| De 50.000 a 200.000 | Vende algunas copias la mayoría de las semanas               |
| Más de unos 500.000 | Se vende muy poco                                            |

Una buena señal: **varios libros** (no solo un superventas) en la primera página con un BSR por debajo de unos 100.000.

Estas son pautas aproximadas nuestras, basadas en cómo se comporta el BSR, no cifras de Amazon.

## Calculadoras de BSR a ventas

Las herramientas gratuitas (por ejemplo, la calculadora de BSR de Self-Publishing Titans) convierten un ranking en una cifra estimada de ventas al día. Son **estimaciones**. Cada herramienta da números distintos. Úsalas para comparar libros, no para planificar ingresos.

## Los límites

- Un ranking es una **foto del momento**. Un libro en el puesto 5.000 hoy puede estar en el 300.000 la semana que viene. Compruébalo varias veces o usa una herramienta que muestre el historial del ranking.
- Una gran promoción o un impulso de anuncios puede hacer que un ranking se vea mejor que las ventas normales.
- Un buen ranking muestra que la gente compra ese **libro**, no que vaya a comprar **el tuyo** (lección 6).

## Hazlo, paso a paso

::: step 1. Encuentra un ranking
Abre amazon.com, busca una de tus ideas de tema en **Books** (Libros) y abre el primer resultado que no sea patrocinado. Baja hasta **Product details** (Detalles del producto) y busca el Best Sellers Rank.

**Sabrás que funcionó cuando** veas una línea como "#16,025 in Books".
:::

::: step 2. Reúne diez rankings
Haz lo mismo con los 10 primeros resultados no patrocinados. En tu hoja de investigación, añade los diez rankings en la columna C de una pestaña nueva "BSR", uno por fila, con el título del libro en la columna A.

**Sabrás que funcionó cuando** la columna C tenga diez números (escríbelos sin comas).
:::

::: step 3. Cuenta los fuertes
En una celda escribe `=COUNTIF(C2:C11,"<100000")` y en otra `=MEDIAN(C2:C11)`. Si tu hoja usa la coma para los decimales, escribe `;` en lugar de `,` entre las partes de la fórmula.

**Sabrás que funcionó cuando** la primera celda muestre cuántos libros están por debajo de 100.000, y puedas decir si son 3 o más (buena señal).
:::

::: step 4. Comprueba un segundo día
Abre otra vez los mismos diez libros al día siguiente y anota los nuevos rankings en la columna D. Compara.

**Sabrás que funcionó cuando** veas cuánto se movieron los rankings y sepas que una sola lectura no basta.
:::

::: step 5. Prueba una calculadora gratuita
Busca "BSR calculator" y abre una gratuita. Escribe un ranking de 30.000 y lee la estimación. Anota el número y el nombre de la herramienta, y apunta que otras herramientas dan otros números.

**Sabrás que funcionó cuando** tengas una estimación con una nota que diga que es solo una suposición.
:::

## Si algo sale mal

- **Todos los rankings pasan de 500.000.** Puede que el tema venda poco. Prueba con uno relacionado y más popular.
- **Un libro tiene un ranking muy bajo y el resto son altos.** Eso es un libro fuerte, no un tema fuerte. Mira la mediana y el recuento.

::: callout mistake
Hacer un libro porque un competidor tiene un gran ranking. Si los otros 19 resultados están por encima del puesto 500.000, los compradores eligen esa marca, no el tema.
:::

::: check Un libro de la primera página tiene un BSR genial, los otros 19 están por encima del puesto 500.000. ¿Es buena idea?

- [ ] Sí, un libro muestra que el tema se vende :: Los compradores eligen ese libro, no el tema.
- [x] No: busca varios libros de la primera página por debajo de unos 100.000 :: Correcto. Un ranking es solo un libro.
      :::

::: check ¿Qué dice Amazon que no es el BSR?

- [x] Una forma precisa de seguir las ventas :: Correcto. Úsalo para comparar y compruébalo varias veces.
- [ ] Actualizado a diario :: Sí se actualiza al menos una vez al día.
      :::

::: checklist Leer el BSR

- Sé encontrar el BSR en la página de un libro
- Sé que cuanto más bajo, mejor, y que cada formato tiene su propio ranking
- Miro la primera página, no solo un libro
- Trato las calculadoras como estimaciones
  :::

::: assignment note Comprobación de ranking
Busca en Amazon una de tus ideas de tema. Anota el BSR de los 10 primeros resultados que no sean anuncios y cuenta cuántos están por debajo de 100.000.
:::
