---
slug: kdp-check-competition
title: Revisa la competencia con honestidad
summary: Mira los libros con los que competirías en la primera página y juzga si un libro nuevo podría ganarse un sitio de forma realista.
outcome: Cada una de tus mejores frases tiene una valoración de competencia y notas sobre lo que los líderes hacen bien y mal.
estCostText: Gratis
---

::: why
La demanda sola no basta. Si la primera página está llena de libros con miles de reseñas de grandes editoriales, a un libro nuevo le costará mucho. Si está llena de libros flojos que aun así se venden, esa es tu oportunidad.
:::

## Mira solo la primera página

Para cada frase de búsqueda, mira la **primera página de resultados** y salta los libros "Sponsored" (Patrocinado), que son anuncios. La mayoría de los compradores nunca pasa de ahí.

## Qué anotar de los 10 primeros

| Qué revisar                 | Qué te dice                                                                 |
| --------------------------- | --------------------------------------------------------------------------- |
| **BSR**                     | ¿Se venden estos libros? (lección 2)                                        |
| **Número de reseñas**       | Lo difícil que es parecer de confianza                                      |
| **Valoración en estrellas** | ¿Están contentos los compradores? Por debajo de 4,2 suele indicar huecos    |
| **Calidad de la portada**   | ¿Podrías hacerla mejor?                                                     |
| **Editorial**               | Las grandes editoriales tienen más fuerza de marketing                      |
| **Fecha de publicación**    | Muchos libros nuevos vendiendo = todavía hay sitio para los recién llegados |
| **Precio**                  | Lo que los compradores esperan pagar                                        |

## Nuestra valoración de la competencia

| Valoración   | Así se ve la primera página                                                                                                              | Nuestra opinión                         |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------- |
| **Verde**    | Varios libros se venden (BSR por debajo de ~100.000), algunos con menos de 100 reseñas, algunos con portadas flojas o valoraciones bajas | Buena oportunidad                       |
| **Amarillo** | Las ventas son buenas, pero la mayoría de los líderes tiene más de 500 reseñas y portadas fuertes                                        | Posible con un enfoque claramente mejor |
| **Rojo**     | No se vende nada, o la primera página es toda de grandes editoriales con miles de reseñas                                                | Déjalo o hazlo más específico           |

Son nuestras pautas, no reglas de Amazon.

## Detecta las oportunidades

- **Libros recientes que se venden bien con pocas reseñas:** los compradores de este nicho están abiertos a autores nuevos.
- **Valoraciones bajas en libros populares:** puedes arreglar de lo que se quejan los lectores.
- **Libros antiguos y anticuados que aún se venden:** hay sitio para una versión nueva y actualizada.

## Hazlo, paso a paso

::: step 1. Crea la pestaña de competencia
En tu hoja de investigación añade una pestaña "Competencia" con las columnas: Frase, Libros con BSR menor de 100k, Menos reseñas, Valoración. Escribe tus cinco mejores frases en la columna A.

**Sabrás que funcionó cuando** haya cinco frases en la columna A.
:::

::: step 2. Lee la primera página de cada frase
Busca cada frase en Books (Libros), salta los resultados Sponsored y abre los 10 primeros. De cada uno anota el BSR, el número de reseñas, la valoración en estrellas, la calidad de la portada y la editorial. Cuenta cuántos tienen un BSR menor de 100.000 y escríbelo en B. Escribe en C el menor número de reseñas de la primera página.

**Sabrás que funcionó cuando** B y C estén rellenas para las cinco frases.
:::

::: step 3. Valora cada frase
En D2 escribe `=IF(AND(B2>=3,C2<100),"Verde",IF(B2>=3,"Amarillo","Rojo"))` y cópiala hacia abajo. Si tu hoja usa la coma para los decimales, escribe `;` en lugar de `,` entre las partes de la fórmula.

**Sabrás que funcionó cuando** una frase con 4 libros fuertes y uno con 60 reseñas muestre Verde, una con 5 libros fuertes pero todos con más de 500 reseñas muestre Amarillo, y una en la que no se vende nada muestre Rojo.

Es una pauta. Compara el resultado con lo que ves tú mismo y cambia una valoración si las portadas o los líderes dicen otra cosa.
:::

::: step 4. Escribe una oportunidad por frase
Para cada frase verde o amarilla escribe un hueco: portada floja, valoración baja, libro antiguo, o un libro nuevo con pocas reseñas que se vende.

**Sabrás que funcionó cuando** cada frase verde o amarilla tenga una línea de oportunidad.
:::

## Si algo sale mal

- **Todo es rojo.** Hazlo más específico, añadiendo a la frase un comprador o una situación, o prueba otro tema.
- **Todo es verde.** Desconfía. Comprueba que saltaste los anuncios y que lees el BSR del formato correcto.
- **No sabes juzgar una portada.** Compárala con las tres mejores de la página y di si la tuya podría verse mejor.

::: callout mistake
Contar el número total de resultados de la búsqueda ("solo 300 resultados, ¡fácil!"). Amazon llena los resultados con productos poco relacionados. Lo que importa es la calidad y las ventas de la primera página.
:::

::: check Tu frase tiene solo 300 resultados de búsqueda. ¿Es buena señal?

- [ ] Sí, competencia fácil :: Amazon llena los resultados con productos poco relacionados.
- [x] No dice mucho: revisa la calidad y las ventas de la primera página :: Correcto. La primera página es lo que ven los compradores.
      :::

::: check Libros recientes con pocas reseñas se venden bien en la primera página. ¿Qué significa?

- [x] Los compradores de ahí están abiertos a autores nuevos :: Correcto. Es una señal verde.
- [ ] El nicho se está muriendo :: Se están vendiendo, así que no.
      :::

::: checklist Revisión de la competencia

- Revisé la primera página sin anuncios
- Anoté BSR, reseñas, valoración, portada, editorial, fecha y precio
- Cada frase tiene una valoración verde, amarilla o roja
  :::

::: assignment note Valora tus frases
Valora tus 5 mejores frases en verde, amarillo o rojo, y escribe una oportunidad que hayas detectado en cada una.
:::
