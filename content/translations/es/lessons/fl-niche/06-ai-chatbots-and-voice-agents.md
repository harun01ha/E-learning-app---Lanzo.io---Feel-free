---
slug: ai-chatbots-and-voice-agents
title: Chatbots y agentes de voz con IA para pequeños negocios
summary: Qué hacen los chatbots y los agentes de voz por las empresas, las formas de crearlos sin código y con código, y las reglas legales y de calidad (avisar de que es una IA, normas de llamadas telefónicas, datos privados).
outcome: Sabes qué implica un proyecto de chatbot o agente de voz y qué reglas debes seguir antes de ofrecer uno.
estCostText: Pruebas gratuitas; los costes de uso dependen del volumen
---

::: why
Las empresas reciben las mismas preguntas todos los días: horarios, precios, plazos de entrega, reservas. Un buen chatbot o agente de voz las responde a cualquier hora. Uno malo da respuestas erróneas, molesta a los clientes o incumple la ley. Los clientes pagan por el bueno.
:::

## Qué hacen

| Tipo              | Dónde vive                     | Trabajos típicos                                                                                       |
| ----------------- | ------------------------------ | ------------------------------------------------------------------------------------------------------ |
| Chatbot web       | Una burbuja de chat en la web  | Responder preguntas con la información propia del negocio, captar clientes potenciales, reservar citas |
| Bot de mensajería | WhatsApp, Instagram, Messenger | Responder preguntas frecuentes, tomar pedidos sencillos, pasar la conversación a una persona           |
| Agente de voz     | Línea telefónica               | Atender llamadas, tomar mensajes, reservar citas, derivar a quien llama                                |

La idea clave: el bot responde **con la información propia del negocio** (páginas web, preguntas frecuentes, listas de precios), no con el conocimiento general de la IA. A eso se le llama darle a la IA una **base de conocimiento**.

## Formas de crearlos

- **Plataformas de chatbots sin código:** subes documentos, defines reglas y pegas un fragmento de código en la web. Es el comienzo más rápido.
- **Herramientas de automatización con pasos de IA** (Make, n8n): más control, y conectan el bot con calendarios, CRM y hojas de cálculo.
- **Plataformas de agentes de voz:** conectan un número de teléfono con una voz de IA que sigue tu guion y tus reglas.
- **Código a medida:** para clientes más grandes; exige habilidades de desarrollo.

Las herramientas cambian rápido, así que compara las opciones actuales cuando empieces un proyecto y comprueba siempre dónde guarda las conversaciones la herramienta.

## Las reglas

## Hazlo paso a paso

::: step 1. Elige un tipo de negocio local
Elige un tipo de negocio (dentista, gimnasio, restaurante) y abre la web de un ejemplo real. Lee sus preguntas frecuentes, su horario y sus páginas de precios.

**Sabrás que funciona cuando** hayas abierto la web de un negocio real y encontrado al menos diez datos por los que podría preguntar un cliente.
:::

::: step 2. Escribe las 20 preguntas
Escribe 20 preguntas que los clientes probablemente hacen, con la respuesta de la web al lado de cada una. Si una respuesta no está en la web, márcala como "preguntar al cliente".

**Sabrás que funciona cuando** tengas 20 preguntas escritas y sepas cuáles no puede responder la web.
:::

::: step 3. Decide qué no debe hacer el bot
Escribe cinco cosas que el bot debe rechazar (por ejemplo, consejos médicos o precios que no están en la web) y la frase que debe decir en su lugar.

**Sabrás que funciona cuando** tengas cinco rechazos escritos con una frase educada.
:::

::: step 4. Prueba un creador de chatbots gratuito
Busca una plataforma de chatbots sin código con plan gratuito. Sube el texto de tus 20 respuestas y hazle tus 20 preguntas. Cuenta las respuestas erróneas.

**Sabrás que funciona cuando** tengas el número de respuestas erróneas sobre 20 y puedas decir qué hay que corregir.
:::

::: step 5. Añade el aviso de IA
Escribe el primer mensaje que envía el bot, indicando que es un asistente de IA y cómo contactar con una persona.

**Sabrás que funciona cuando** el primer mensaje mencione la IA y una forma de hablar con una persona.
:::

## Si algo sale mal

- **El bot se inventa respuestas.** Añade una regla: "Si la respuesta no está en los documentos, di que no lo sabes y ofrece pasar con una persona."
- **No encuentras una plataforma gratuita.** Usa una prueba y cancela antes de que cobre, o escribe solo el briefing.
- **Te tienta crear bots que llamen a otras personas.** No lo hagas. Solo creamos bots de llamadas entrantes.

::: callout warning
Información general, no asesoramiento legal. Comprueba las normas del país de tu cliente.
:::

1. **Avisa de que es una IA.** Según la Ley de IA de la UE (artículo 50), hay que informar a las personas de que hablan con un sistema de IA, salvo que sea evidente. Se aplica desde el 2 de agosto de 2026. Fuera de la UE, sigue siendo lo honesto. Una línea sencilla basta: "Hola, soy el asistente de IA de la clínica."
2. **Llamadas telefónicas en EE. UU.:** en febrero de 2024, la FCC dictaminó que las voces generadas por IA cuentan como voces "artificiales" según la Ley de Protección de los Consumidores de Telefonía (TCPA). Las llamadas salientes con voces de IA necesitan el consentimiento que exige esa ley. Nuestra regla: **crea solo agentes de voz de llamadas entrantes** (que contestan llamadas), nunca llamadas salientes a listas.
3. **Datos privados:** los bots recogen nombres, números de teléfono y a veces datos de salud o de dinero. Sigue el RGPD en la UE: informa a los usuarios de lo que se recoge, guarda solo lo necesario y elige herramientas que permitan al cliente borrar los datos.
4. **Pasa a una persona.** Da siempre una forma clara de hablar con una persona, y nunca dejes que un bot dé consejos médicos, legales o financieros.

## Comprobaciones de calidad antes del lanzamiento

- Hazle 30 preguntas reales de clientes. Cuenta las respuestas erróneas.
- Pregúntale cosas que no debería responder (precios de la competencia, consejos médicos). Debería negarse con educación.
- Intenta que diga algo grosero o falso. Corrige las reglas hasta que no lo haga.
- Comprueba el coste por conversación, para que la factura del cliente no le sorprenda.

::: callout tip
Empieza con un bot acotado: "responde las 20 preguntas más habituales de una clínica dental y reserva citas". Los bots acotados funcionan mejor y son más fáciles de vender que "una IA que lo hace todo".
:::

::: check ¿De dónde debe sacar sus respuestas el chatbot de un cliente?

- [ ] Del conocimiento general de la IA :: El conocimiento general puede equivocarse sobre este negocio.
- [x] De la información propia del negocio: páginas, preguntas frecuentes, listas de precios :: Correcto. Esa es la base de conocimiento del bot.
      :::

::: check ¿Qué trabajo de agente de voz sí creamos?

- [x] Contestar las llamadas entrantes de una clínica :: Correcto. Solo agentes de voz de llamadas entrantes.
- [ ] Llamar a una lista de números de teléfono con una voz de IA :: En EE. UU., las voces de IA cuentan como voces artificiales y necesitan consentimiento. Nunca creamos llamadas salientes a listas.
      :::

::: checklist Antes de continuar

- Conozco los tres tipos de bots
- Sé que los bots deben responder con la información propia del negocio
- Conozco las cuatro reglas: avisar de que es una IA, nada de llamadas salientes con IA, proteger los datos, pasar a una persona
  :::

::: assignment note Reúne las preguntas
Elige un tipo de negocio local (dentista, gimnasio, restaurante). Escribe las 20 preguntas que sus clientes probablemente hacen más. Esa lista es el comienzo del briefing de un proyecto de chatbot.
:::
