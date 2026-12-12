---
title: 'El Próximo Capítulo de la Extensión de Revoke.cash'
description: El panorama de amenazas ha evolucionado mucho más allá de las autorizaciones maliciosas. Para mantener a salvo a los usuarios, la extensión de Revoke.cash recibe una gran actualización, impulsada por una nueva alianza con Fairside.
date: 2026-04-03
author: Rosco Kalis
---

# Revoke x Fairside: El Próximo Capítulo de la Extensión de Revoke.cash

Cuando lanzamos la extensión de navegador de Revoke.cash, la mayor amenaza para los usuarios de criptomonedas eran las autorizaciones de tokens maliciosas. Si lograbas detectar una autorización dañina antes de que vaciara tu cartera, estabas a salvo. Eso ya no es así.

Los estafadores de hoy no dependen solo de las autorizaciones y de los mensajes Permit. Engañan a los usuarios para que firmen transacciones fraudulentas que parecen legítimas. Envenenan tu historial de transacciones con direcciones de apariencia casi idéntica, con la esperanza de que copies y pegues la equivocada. Compran anuncios patrocinados en Google que enlazan a sitios de phishing.

Una herramienta que solo vigila las autorizaciones dañinas ya no es suficiente. Pero, con todo el trabajo que estamos haciendo en la aplicación web principal de Revoke, no hemos podido mantener la extensión al día por nuestra cuenta. Por eso nos hemos asociado con Fairside para crear la mayor actualización de la extensión de Revoke hasta la fecha. La infraestructura y los sistemas de seguridad de Fairside impulsan muchas de las nuevas funciones de toda la extensión, desde la simulación de transacciones hasta las funciones avanzadas y la cobertura por robo del plan Standard.

::video{src="/assets/videos/revoke-extension-update.mp4" title="Revoke Extension Update" width="1080" height="1080" controls preload="metadata"}

Es posible que algunos ya hayan visto una versión preliminar de la extensión actualizada. Durante las últimas tres semanas lanzamos una beta pública y recogimos muchos comentarios. A partir de esos comentarios, el modelo se ha perfilado en dos planes: **Revoke Sidekick Lite** y **Revoke Sidekick Standard**.

## Revoke Sidekick Lite (Gratis)

El plan Lite incluye el conjunto básico de funciones de protección impulsadas por el nuevo sistema, entre ellas la simulación de transacciones, la comprobación de autorizaciones y las puntuaciones de Ethos en X. Incluso el plan Lite es mucho más potente que toda la versión anterior de la extensión.

### Simulación de Transacciones

Ahora la extensión simula cada transacción antes de que la firmes y te muestra exactamente lo que va a ocurrir: qué tokens saldrán de tu cartera, cuáles llegarán y qué autorizaciones se concederán. Se acabó confirmar transacciones a ciegas y esperar que todo salga bien.

### Comprobador de Autorizaciones

Ahora puedes comprobar tus autorizaciones de tokens directamente desde la extensión para tener una visión rápida estés donde estés.

### Puntuaciones de Ethos en X

La extensión muestra las puntuaciones de reputación de Ethos en los perfiles de X, lo que te da una forma rápida de valorar hasta qué punto es fiable una cuenta antes de interactuar con su contenido o seguir sus enlaces.

## Revoke Sidekick Standard

Revoke Sidekick Standard incluye todo lo del plan Lite, además de funciones adicionales para una protección más avanzada.

### Avisos sobre Anuncios

Los estafadores compran habitualmente anuncios de Google para protocolos DeFi populares y dirigen a los usuarios a clones de phishing muy convincentes. La extensión detecta los resultados de búsqueda patrocinados y te avisa de ellos para protegerte de los ataques de phishing.

### Detección de Envenenamiento de Direcciones

El [envenenamiento de direcciones](/learn/security/what-is-address-poisoning) es una de las estafas de bajo esfuerzo más eficaces: los atacantes envían transacciones de valor cero desde direcciones casi idénticas a otras con las que has interactuado, con la esperanza de que la próxima vez copies la dirección equivocada. La extensión marca estas direcciones envenenadas en Etherscan y en otros exploradores de bloques antes de que cometas un error que te salga caro.

### Detección de Suplantadores en X

El Twitter cripto está lleno de suplantadores. El plan Standard marca las cuentas que probablemente estén suplantando a figuras de confianza, para que puedas detectar las falsas antes de confiar en sus enlaces o consejos.

### Modo Lento (Mantener Pulsado para Confirmar)

Para las transacciones de gran valor o sospechosas, la extensión introduce una interacción de "mantener pulsado para confirmar" que te obliga a hacer una pausa antes de firmar. Esta sencilla fricción puede marcar la diferencia entre detectar una estafa y perder tus fondos.

### Cobertura por Robo de Fairside

Ninguna protección es 100 % infalible, así que Revoke Sidekick Standard también incluye una cobertura por robo de hasta 30.000 dólares proporcionada por [Fairside](https://fairside.io/).

## La Alianza con Fairside

Mantener una extensión de seguridad por delante del panorama de amenazas requiere una experiencia profunda y especializada en detección de amenazas en tiempo real, justo aquello en torno a lo que [Fairside](https://fairside.io/) ha construido toda su empresa. Ahora la extensión se desarrolla y se opera en colaboración con Fairside, combinando la ingeniería de seguridad y la infraestructura de Fairside con el alcance y la reputación de Revoke para ofrecer un producto más sólido del que cualquiera de los dos podría crear por separado.

## Sobre el Paso a Código Cerrado

Como parte de esta nueva configuración, la extensión pasa a un modelo de código cerrado. Entendemos que esto se aparta de nuestras raíces de código abierto, y no nos lo tomamos a la ligera. Pero existe una tensión fundamental en las herramientas de seguridad de código abierto: la misma transparencia que permite a la comunidad auditar tu código también permite que aquellos de quienes intentas proteger a los usuarios lo estudien, encuentren huecos y creen formas de esquivarlo.

No es una preocupación hipotética. Hemos visto a actores maliciosos atacar específicamente la lógica de detección de herramientas de seguridad de código abierto. Todos los desarrolladores de kits de phishing y todos los operadores de wallet drainers tienen acceso al mismo código fuente que tú. Cuando tus reglas de detección son públicas, evadirlas es cuestión de leer el código.

Es la misma razón por la que el software antivirus, las funciones de seguridad de los navegadores y los firewalls de carteras suelen ser de código cerrado. El dilema entre la auditabilidad pública y la protección eficaz es real y, para una herramienta cuyo único propósito es atrapar a actores maliciosos, creemos que la protección eficaz tiene que imponerse.

## Sobre las Tarifas y la Cobertura

**Revoke Sidekick Lite es gratis.** La simulación de transacciones, la comprobación de autorizaciones y las puntuaciones de Ethos están disponibles sin coste alguno, y te dan más protección que toda la versión anterior de la extensión.

**Revoke Sidekick Standard** añade funciones de protección adicionales y cobertura por robo, impulsadas y operadas por Fairside. Para financiar estas funciones, se aplica una tarifa del 0,8 % a determinados swaps en DEX mientras el plan Standard está activo.

## Qué Le Espera a la Extensión

Con la nueva alianza, cabe esperar que lleguen muchas funciones nuevas y mejoras a la extensión. La misión no ha cambiado: la extensión seguirá evolucionando con nuevas funciones que ayuden a mantenerte a salvo en todo el sector cripto. Con los recursos dedicados de Fairside, la extensión puede evolucionar ahora con el foco y la atención que necesita.

[Consigue la extensión ahora](https://chromewebstore.google.com/detail/revokecash-web3-scam-prot/nmniboccheadcclilkfkonokbcoceced).
