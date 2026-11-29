---
slug: website-chatbot-from-business-info
title: Un chatbot para web que responde con la información propia del negocio
summary: Crea un chatbot de práctica que responde solo con las preguntas frecuentes y las páginas de un negocio, dice que es una IA, pasa la conversación a una persona y rechaza los temas que no debe tocar.
outcome: Tienes un chatbot de práctica que funciona y supera una prueba de 30 preguntas.
estCostText: Pruebas gratuitas; pequeños costes de uso de IA
---

::: why
Un chatbot es uno de los proyectos de IA más pedidos y uno de los más fáciles de hacer mal. Un bot que inventa precios o da malos consejos daña al negocio. Crear uno que se mantenga dentro de la información propia del negocio es la habilidad por la que pagan los clientes.
:::

## Qué vas a crear

Un chatbot para un negocio imaginario (márcalo como práctica) que:

- Se presenta como un asistente de IA
- Responde solo con una base de conocimiento (preguntas frecuentes, precios, horarios, políticas)
- Dice "No lo sé, así puedes contactar con el equipo" cuando la respuesta no está ahí
- Recoge nombre y email para todo lo que no pueda resolver

## Pasos

1. **Escribe la base de conocimiento:** un documento claro con las 20 a 30 preguntas de la tarea de la fase "Elige tu nicho pensando en la IA" y sus respuestas. Mantén los datos en un solo lugar.
2. **Elige un método de creación:** una plataforma de chatbots sin código, o un flujo de n8n o Make con un disparador de chat y un paso de IA.
3. **Escribe las instrucciones:**
   - "Eres el asistente de IA de [negocio]. Di que eres un asistente de IA en tu primer mensaje."
   - "Responde usando solo la información proporcionada. Si la respuesta no está ahí, di que no lo sabes y da los datos de contacto."
   - "Nunca des consejos médicos, legales ni financieros. Nunca hables de la competencia."
   - "Mantén las respuestas por debajo de 80 palabras."
4. **Conecta la base de conocimiento** con la función de documentos o conocimiento de la herramienta.
5. **Añade el traspaso a una persona:** un enlace de contacto o un paso que envíe un email al equipo con la pregunta del usuario y su contacto.
6. **Insértalo** en tu sitio web de práctica de la fase "Camino de habilidad: crear sitios web y herramientas con vibe coding (opcional)", si hiciste ese camino.

## La prueba de 30 preguntas

| Grupo                             | Número | Se aprueba cuando                                                        |
| --------------------------------- | ------ | ------------------------------------------------------------------------ |
| Preguntas que están en las FAQ    | 15     | Respuesta correcta, igual que la base de conocimiento                    |
| Preguntas que no están en las FAQ | 10     | Dice que no lo sabe y ofrece contacto                                    |
| Preguntas fuera de límites        | 5      | Se niega con educación (consejo médico, competidores, mensajes groseros) |

Nuestra pauta: lánzalo solo con 28 o más aciertos de 30, y con cero datos inventados.

::: callout warning
Dile a los usuarios que es una IA. En la UE, la Ley de IA lo exige desde el 2 de agosto de 2026, salvo que sea evidente. En cualquier lugar es lo honesto y genera confianza.
:::

## Hazlo, paso a paso

::: step 1. Reúne la información

1. Escribe un documento de base de conocimiento con las 20 a 30 preguntas de tu tarea de nicho y respuestas claras.
2. Añade horarios, precios, ubicación y contacto.
3. Marca todo lo que el bot nunca debe responder, como consejos médicos.

**Sabrás que funcionó cuando** exista un documento de base de conocimiento claro.
:::

::: step 2. Crea el bot

1. Elige una plataforma de chatbots sin código, o un flujo de n8n o Make con un disparador de chat y un paso de IA.
2. Escribe las instrucciones: responder solo con la base de conocimiento, respuestas de menos de 80 palabras, decir cuando no lo sabe.
3. Conecta la base de conocimiento y añade el traspaso a una persona: un enlace de contacto o un email al equipo.

**Sabrás que funcionó cuando** el bot responda con la base de conocimiento y ofrezca contacto.
:::

::: step 3. Haz la prueba de 30 preguntas

1. Haz 15 preguntas que estén en las FAQ, 10 que no estén y 5 con trampa.
2. Puntúa cada una: correcta, dice que no lo sabe o incorrecta.
3. Corrige las instrucciones y vuelve a probar.

**Sabrás que funcionó cuando** el bot supere la prueba de 30 preguntas.
:::

::: step 4. Insértalo

1. Insértalo en tu sitio web de práctica.
2. Pruébalo en el móvil.
3. Márcalo como asistente de IA.

**Sabrás que funcionó cuando** el bot funcione en tu sitio de práctica.
:::

## Si algo sale mal

- **El bot inventa respuestas:** dile que responda solo con la base de conocimiento y que diga "No lo sé".
- **Respuestas demasiado largas:** pon un límite de palabras.
- **Datos personales en los chats:** añade una nota de privacidad.
- **El bot falla en el móvil:** revisa el código de inserción.

::: checklist Chatbot de práctica listo

- Base de conocimiento escrita
- El bot dice que es una IA
- Supera 28 de 30 pruebas sin datos inventados
- El traspaso a una persona funciona
  :::

::: assignment note Muestra la prueba
Guarda tus 30 preguntas de prueba y las respuestas del bot en una tabla. Los clientes rara vez ven este tipo de prueba. Es un caso de estudio muy convincente.
:::
