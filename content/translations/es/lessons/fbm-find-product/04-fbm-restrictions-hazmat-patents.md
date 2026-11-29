---
slug: fbm-restrictions-hazmat-patents
title: "Productos restringidos, peligrosos y patentados: compruébalo antes de enamorarte"
summary: Comprueba en minutos si una idea está prohibida o necesita aprobación en Amazon, cuenta como mercancía peligrosa para Amazon o tu transportista, o puede estar cubierta por una patente.
outcome: Cada idea de tu lista corta está marcada como libre, con aprobación, peligrosa o con riesgo de patente, y solo se quedan las ideas libres.
estCostText: Gratis
---

::: why
Enviar tú mismo no te libra de las reglas de Amazon. Un producto prohibido o con aprobación no se puede publicar, uno peligroso puede ser bloqueado por Amazon **y** rechazado por tu transportista, y uno patentado puede ser retirado después de que hayas pagado el stock. Diez minutos por idea ahora te ahorran meses después.
:::

## Comprobación 1: los límites de Amazon

| Tipo                               | Qué significa                                | Ejemplos                                                           |
| ---------------------------------- | -------------------------------------------- | ------------------------------------------------------------------ |
| Prohibido                          | Nadie puede venderlo en Amazon               | Armas de fuego, tabaco, productos falsificados                     |
| Restringido                        | Solo se permite bajo ciertas condiciones     | Algunos artículos de alimentación, automoción y salud              |
| Regulado                           | Se permite, pero debe cumplir normas legales | Productos con advertencias o certificados obligatorios             |
| Categoría con aprobación ("gated") | Primero debes solicitarlo y que te aprueben  | Juguetes, suplementos, alimentación, joyería, productos sanitarios |

Busca el tipo de producto con "Amazon restricted" y lee solo las páginas del propio Amazon. Cuando tengas una cuenta de vendedor, usa **Add a Product** (Añadir un producto) en Seller Central: si aparece "Apply to sell" (Solicitar para vender), está restringido para ti. Nuestra regla para un primer producto: **si necesita aprobación, descártalo**.

## Comprobación 2: mercancías peligrosas, dos veces

Amazon considera **mercancías peligrosas** (hazmat) muchos artículos cotidianos: aerosoles, perfume, esmalte de uñas, aceites esenciales, pegamentos fuertes y todo lo que lleve una **batería de litio**. Estas reglas también se aplican a los anuncios FBM.

Tu **transportista** tiene sus propias reglas. USPS las enumera en la **Publication 52**: algunos artículos no se pueden enviar de ninguna manera, otros solo por vía terrestre y algunos necesitan etiquetas y embalajes especiales. UPS y FedEx exigen un acuerdo de mercancías peligrosas para muchos de ellos.

## Hazlo paso a paso

::: step 1. Crea la tabla de comprobaciones
Añade una pestaña llamada "Comprobaciones" con las columnas: Idea, Límites de Amazon, Peligroso (Amazon), Peligroso (transportista), Señales de patente, Mantener. Escribe tus 5 mejores ideas en la columna A.

**Sabrás que funcionó cuando** cinco ideas estén en la columna A con celdas vacías a la derecha.
:::

::: step 2. Comprueba los límites de Amazon
Para cada idea, busca el tipo de producto más "Amazon restricted" y abre la página del propio Amazon. Abre también una página de producto real del mismo tipo y busca un mensaje como "Apply to sell" o "This product requires approval" (puede que necesites una cuenta de vendedor; si aún no tienes, escribe "Revisar luego"). Escribe Libre, Con aprobación o Revisar luego.

**Sabrás que funcionó cuando** cada idea tenga una de estas tres expresiones.
:::

::: step 3. Comprueba las mercancías peligrosas dos veces
Mira en cada idea si hay baterías, líquidos, aerosoles, imanes o fragancia. Escribe Sí o No en Amazon. Luego abre la página de la USPS Publication 52 de las fuentes y busca en ella el tipo de producto. Escribe Sí o No en transportista.

**Sabrás que funcionó cuando** las dos columnas de mercancías peligrosas estén rellenas en todas las ideas.
:::

::: step 4. Haz una primera búsqueda de patentes
Abre Google Patents y el Patent Public Search de la USPTO. Escribe dos o tres palabras sencillas del producto y de su característica principal. Abre los primeros resultados y mira los dibujos. Mira también los anuncios de la competencia por si dicen "patented" o "patent pending".

**Sabrás que funcionó cuando** hayas escrito Libre, Alerta o No seguro para cada idea, con un motivo de una línea.
:::

::: step 5. Marca las ideas que te quedas
En la columna Mantener escribe `=IF(AND(B2<>"Con aprobación",C2="No",D2="No",E2<>"Alerta"),"Mantener","Fuera")` y cópiala hacia abajo. Si tu hoja usa coma para los decimales, escribe `;` en lugar de `,` entre las partes de la fórmula.

**Sabrás que funcionó cuando** solo las ideas sin problemas muestren Mantener, y sepas por qué falló cada idea con Fuera.
:::

## Si algo sale mal

- **No estás seguro/a de los resultados de patentes.** Márcalo como "No seguro" y consulta a un profesional de patentes antes de pedir stock. Esto es información general, no asesoramiento legal.
- **Todas las ideas tienen un problema de mercancías peligrosas.** Vuelve a la lista de ideas y filtra primero las baterías, los líquidos y los aerosoles.
- **Un competidor menciona una patente.** Tómalo como una advertencia y busca otro producto.

::: callout warning
Los productos con **baterías, líquidos, aerosoles o imanes** son la sorpresa más común. Para un primer producto FBM, déjalos fuera por completo.
:::

## Comprobación 3: patentes

- Una **patente de utilidad** protege cómo funciona algo; una **patente de diseño** protege cómo se ve. Ambas pueden cubrir artículos cotidianos sencillos.
- Los titulares de patentes de utilidad de EE. UU. pueden usar el programa **APEX** de Amazon. Los vendedores señalados tienen **3 semanas** para responder; una revisión neutral requiere un depósito de **4.000 $**; si el producto infringe la patente, se retiran los anuncios.

Una primera comprobación gratuita:

1. Busca "patented" o un número de patente en los anuncios y en los embalajes de la competencia.
2. Busca en **Google Patents** y en el **Patent Public Search** de la USPTO con palabras sencillas del producto y de su característica clave.
3. Mira los dibujos, no solo las palabras.
4. Pregunta a tu futuro proveedor (la fase "Encuentra un proveedor") si el diseño es suyo o es común.

Un producto que venden muchas marcas con diseños ligeramente distintos suele tener menos riesgo. Uno que solo venden una o dos marcas, todas con la misma característica ingeniosa, es una señal de advertencia. Esto es información general, no asesoramiento legal.

## Marca cada idea

| Idea | Límites de Amazon | Peligroso (Amazon o transportista) | Señales de patente | ¿Mantener? |
| ---- | ----------------- | ---------------------------------- | ------------------ | ---------- |
|      |                   |                                    |                    |            |

::: callout mistake
No pienses "lo cambié un 10 %, así que es mío". Cambiar el color no hace tuyo un diseño patentado.
:::

::: check ¿Enviar tú mismo te permite vender más fácilmente productos con aprobación o peligrosos?

- [ ] Sí, Amazon solo controla FBA :: Las reglas de Amazon también se aplican a los anuncios FBM.
- [x] No, las reglas de Amazon siguen aplicándose y tu transportista tiene las suyas :: Correcto. USPS enumera sus reglas en la Publication 52.
      :::

::: check ¿Qué debes dejar fuera de un primer producto FBM?

- [x] Baterías, líquidos, aerosoles e imanes :: Correcto. Son la sorpresa más común.
- [ ] Cualquier cosa de más de 5 lb :: Lo pesado suele ir bien para FBM.
      :::

::: checklist Mis comprobaciones

- Comprobé los límites de Amazon de cada idea
- Comprobé las mercancías peligrosas de cada idea con Amazon y con mi transportista
- Hice una primera comprobación gratuita de patentes de cada una
- Solo quedan ideas libres en mi lista corta
  :::

::: assignment note Mi lista corta marcada
Pega tu tabla y di qué ideas quitaste y por qué.
:::
