---
slug: kdp-royalties-printing
title: Regalías y costes de impresión, con un ejemplo práctico
summary: Aprende cuánto ganas por cada venta de ebook y de tapa blanda, con las reglas de 2026 y los costes de impresión, con números reales.
outcome: Puedes calcular tus regalías para cualquier precio antes de publicar.
estCostText: Gratis
---

::: why
El precio decide cuánto ganas por ejemplar y si los anuncios podrán compensar algún día. Unos pocos centavos de coste de impresión, o un precio un centavo por debajo de un límite, pueden reducir tus regalías a la mitad. Haz las cuentas antes de publicar, no después.
:::

## Regalías del ebook

Eliges una de dos opciones:

| Opción  | Porcentaje                                                          | Cuándo puedes usarla                                                  |
| ------- | ------------------------------------------------------------------- | --------------------------------------------------------------------- |
| **70%** | 70% del precio de lista (sin IVA) menos un pequeño coste de entrega | Precio de **$2.99 a $12.99** en Amazon.com, en los países habilitados |
| **35%** | 35% del precio de lista                                             | Cualquier precio permitido                                            |

- **Novedad de 2026:** desde el **7 de julio de 2026**, la opción del 70% sube hasta **$12.99** (era $9.99 desde 2007). Otras tiendas de Amazon tuvieron cambios equivalentes.
- El **coste de entrega** depende del tamaño del archivo. Amazon dice que de media son unos **$0.06** por venta. Los archivos grandes, con muchas imágenes, cuestan más.

## Regalías de la tapa blanda

Regalía de la tapa blanda = **porcentaje × precio de lista − coste de impresión**.

| Tienda                                                             | Porcentaje del 50%      | Porcentaje del 60%    |
| ------------------------------------------------------------------ | ----------------------- | --------------------- |
| Amazon.com                                                         | Precio de $9.98 o menos | Precio de $9.99 o más |
| Tiendas de Amazon en la UE (.de, .fr, .es, .it, .nl, .ie, .com.be) | €9.98 o menos           | €9.99 o más           |
| Amazon.co.uk                                                       | £7.98 o menos           | £7.99 o más           |

Los ejemplares vendidos con **Expanded Distribution** (librerías y bibliotecas fuera de Amazon) ganan el 40% menos la impresión.

## Costes de impresión (tinta negra, Amazon.com)

| Páginas      | Tamaño normal (hasta 6.12 × 9 in) | Tamaño grande             |
| ------------ | --------------------------------- | ------------------------- |
| De 24 a 110  | $2.30 fijos                       | $2.84 fijos               |
| De 110 a 828 | $1.00 + $0.012 por página         | $1.00 + $0.017 por página |

Tiendas de la UE: €0.75 + €0.012 por página en tamaños normales. La tinta de color cuesta mucho más (la fase "Crea un libro de actividades o de bajo contenido").

## Ejemplo práctico 1: una guía de 120 páginas (nuestro ejemplo)

Tapa blanda de 6 × 9 pulgadas, tinta negra, 120 páginas. Impresión = $1.00 + 120 × $0.012 = **$2.44**.

| Precio de lista | Porcentaje | Regalía                   |
| --------------- | ---------- | ------------------------- |
| $8.99           | 50%        | $4.50 − $2.44 = **$2.06** |
| $9.99           | 60%        | $5.99 − $2.44 = **$3.55** |
| $12.99          | 60%        | $7.79 − $2.44 = **$5.35** |

Ebook de la misma guía a $4.99, con la opción del 70%: unos $3.49 − $0.06 = **$3.43**.

::: image kdp-how-it-works-04-d.png
El ejemplo práctico 1 en una imagen: un dólar más te lleva al porcentaje del 60% y suma $1.49 por ejemplar.
:::

## Ejemplo práctico 2: un libro para colorear (nuestro ejemplo)

8.5 × 11 pulgadas (tamaño grande), tinta negra, 100 páginas. Impresión = **$2.84**.

| Precio de lista | Porcentaje | Regalía                   |
| --------------- | ---------- | ------------------------- |
| $7.99           | 50%        | $4.00 − $2.84 = **$1.16** |
| $9.99           | 60%        | $5.99 − $2.84 = **$3.15** |

Subir el precio $2 casi triplica la regalía. Por eso muchos libros de actividades están en $9.99 o más.

## Hazlo paso a paso

::: step 1. Crea la hoja de regalías
Abre una hoja de cálculo y llama "Regalías" a una pestaña. En la fila 1 escribe: Libro, Páginas, Precio, Coste de impresión, Porcentaje, Regalía. En la fila 2 escribe: `Guía`, 120, 8.99.

**Sabrás que funcionó cuando** la fila 2 tenga el nombre, las páginas y el precio.
:::

::: step 2. Añade las fórmulas
Para una tapa blanda de tamaño normal, escribe esto en la fila 2. Si tu hoja usa coma para los decimales, escribe `;` en lugar de `,` entre las partes de la fórmula.

- D2 (impresión): `=IF(B2<=110,2.3,1+0.012*B2)`
- E2 (porcentaje): `=IF(C2>=9.99,0.6,0.5)`
- F2 (regalía): `=ROUND(E2*C2-D2,2)`

**Sabrás que funcionó cuando** D2 muestre 2.44, E2 muestre 0.5 y F2 muestre 2.06.
:::

::: step 3. Prueba el límite de precio
Copia la fila 2 en las filas 3 y 4 y cambia los precios a 9.99 y 12.99.

**Sabrás que funcionó cuando** F3 muestre 3.55 y F4 muestre 5.35, y veas que un dólar más sumó unos $1.49 por ejemplar.
:::

::: step 4. Añade la línea del ebook
En una fila nueva escribe `Guía ebook` y un precio de 4.99. En F5 escribe `=ROUND(0.7*C5-0.06,2)`.

**Sabrás que funcionó cuando** F5 muestre 3.43.
:::

::: step 5. Pon precio a tu propia idea
Elige tu mejor idea de la lección 1. Escribe sus páginas y tres precios (por ejemplo 8.99, 9.99, 12.99). Para un tamaño grande como 8.5 x 11, cambia D por `=IF(B2<=110,2.84,1+0.017*B2)`. Después abre la página de la calculadora de regalías de KDP (busca "KDP royalty calculator") y compara una de tus filas con ella.

**Sabrás que funcionó cuando** tu hoja y la calculadora coincidan con una diferencia de pocos centavos, y puedas decir qué precio elegirías.
:::

## Si algo sale mal

- **Tu resultado se aleja unos centavos de la calculadora.** Los precios cambian, o la calculadora redondea de otra forma. Confía en la calculadora y luego actualiza tu hoja.
- **Tu regalía sale negativa.** El precio es demasiado bajo para ese número de páginas. Sube el precio o quita páginas.
- **Páginas a color.** La impresión a color cuesta mucho más. No uses estos números para libros a color.

::: callout tip
Confirma siempre tus números con la **calculadora de regalías** de KDP antes de publicar. Los precios y los costes cambian, y la calculadora muestra todas las tiendas.
:::

::: callout mistake
Poner a una tapa blanda un precio de $9.98 u $8.99 "para que parezca barata". En Amazon.com pasas al porcentaje del 50% y puedes ganar menos de la mitad de lo que te daría $9.99.
:::

::: check Una tapa blanda en Amazon.com tiene un precio de $9.98. ¿Qué porcentaje de regalías se aplica?

- [x] 50% :: Correcto. Desde $9.99 es el 60%. Un centavo puede cambiar mucho.
- [ ] 60% :: El 60% empieza en $9.99.
      :::

::: check ¿Cómo se calcula la regalía de una tapa blanda?

- [ ] Porcentaje × precio de lista :: También se resta el coste de impresión.
- [x] Porcentaje × precio de lista − coste de impresión :: Correcto. Haz esta cuenta antes de fijar tu precio.
      :::

::: checklist Cuentas de regalías

- Conozco el rango de precios del 70% del ebook ($2.99 a $12.99)
- Conozco el límite del 50%/60% de la tapa blanda
- Sé calcular el coste de impresión para mi número de páginas
- Revisaré la calculadora de KDP antes de publicar
  :::

::: assignment note Pon precio a tres libros
Usa la calculadora con un libro para colorear de 100 páginas y una guía de 150 páginas, con tres precios cada uno. Anota la regalía por ejemplar del ebook y de la tapa blanda.
:::
