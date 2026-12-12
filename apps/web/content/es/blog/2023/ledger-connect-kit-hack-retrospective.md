---
title: 'Hackeo de Ledger Connect Kit: Retrospectiva'
description: El 14 de diciembre, la biblioteca de conexión de Ledger (ledger-connect-kit) se vio comprometida. Esto afectó a muchos sitios web del mundo cripto, incluido Revoke.cash. Analizamos a fondo la causa y las lecciones aprendidas.
date: 2023-12-15
author: Rosco Kalis
---

# Hackeo de Ledger Connect Kit: Retrospectiva

Estaba almorzando con mi amigo David cuando vi que aparecían varias notificaciones en mi teléfono. Al principio pensé que podían esperar hasta después del almuerzo, pero cuando eché un vistazo al contenido me di cuenta de que era algo muy grave. Tras leer que nuestro frontend había sido comprometido, dejé a David con la cuenta del almuerzo y volví corriendo a la oficina.

De vuelta en la oficina, intenté encontrar la manera de apagar por completo un sitio web desplegado en Vercel. Como no lo conseguí, recurrí a la segunda mejor opción: pagar 150 dólares a Vercel para bloquear el sitio web detrás de una pantalla de autenticación. Así ningún usuario nuevo podría acceder al sitio web por el momento, lo que me daba tiempo para averiguar qué había pasado y cómo solucionarlo.

## Qué Salió Mal

Revoke.cash utiliza la popular biblioteca [Wagmi](https://wagmi.sh/) para conectarse a las carteras de los usuarios y comunicarse con la blockchain. Esta biblioteca, a su vez, utiliza la biblioteca `ledger-connect-kit` de Ledger para conectarse a los dispositivos Ledger. Y debido a vulnerabilidades en los procesos de desarrollo de Ledger, un tercero no autorizado pudo publicar una versión maliciosa de `ledger-connect-kit`.

Esta versión maliciosa de `ledger-connect-kit` inyectaba un script en los sitios web que la usaban. Al conectar tu cartera, este script enviaba solicitudes maliciosas de transacción o de firma a las carteras de los usuarios. Si esos usuarios aprobaban estas solicitudes en sus carteras, perdían sus fondos a manos del estafador.

Ledger ha publicado en su sitio web [un comunicado](https://www.ledger.com/blog/a-letter-from-ledger-chairman-ceo-pascal-gauthier-regarding-ledger-connect-kit-exploit) con su versión de los hechos. En la explicación que sigue, usamos la información de ese comunicado para explicar lo que ocurrió. **Actualización**: Ledger ha publicado [una explicación más detallada](https://www.ledger.com/blog/security-incident-report) del exploit. Hemos actualizado la explicación que sigue para reflejar esta nueva información y corregir algunas imprecisiones sobre las prácticas de desarrollo de Ledger.

### Ataque a la Cadena de Suministro

Como tantos sitios web de criptomonedas usan estas bibliotecas, la versión maliciosa de `ledger-connect-kit` pudo robar fondos a muchos usuarios de distintos sitios web populares. Y Revoke.cash fue uno de los sitios web afectados. Este tipo de ataque se conoce como [ataque a la cadena de suministro](https://en.wikipedia.org/wiki/Supply_chain_attack).

En general, los desarrolladores se protegen de los ataques a la cadena de suministro "fijando" las versiones de las dependencias que instalan. Esto significa que, en lugar de usar siempre la última versión de una dependencia, instalan una versión concreta. De este modo, si una dependencia se ve comprometida, el desarrollador no se verá afectado hasta que actualice a la versión comprometida. **Esta es una técnica que nosotros también usamos.**

### El Mecanismo de Distribución de Ledger

Sin embargo, la biblioteca `ledger-connect-kit` de Ledger usa un mecanismo de distribución diferente al de la mayoría de las bibliotecas. En lugar de obtener la biblioteca desde NPM (Node Package Manager), la distribuyen a través de una CDN (Content Delivery Network, o red de distribución de contenidos). Esto significa que los desarrolladores no pueden fijar la versión de `ledger-connect-kit` que usan. En su lugar, siempre reciben la última versión, aunque no lo hayan elegido.

::img{src="/assets/images/blog/2023/ledger-connect-kit-hack-retrospective/connect-kit-loader.jpg" alt="Ledger Connect Kit Loader" width="1200" height="240"}

Esto es precisamente lo que hizo que este exploit fuera tan peligroso. Como los desarrolladores de aplicaciones no podían fijar la versión de `ledger-connect-kit` que usaban, siempre estaban usando la última versión. Y cuando se publicó la versión maliciosa, se vieron afectados de inmediato, y la única forma de solucionarlo era eliminar por completo la dependencia y volver a desplegar su sitio web.

### Las Prácticas de Desarrollo de Ledger

La sección anterior explica cómo este exploit pudo propagarse a tantos sitios web en tan poco tiempo. Pero todavía no explica cómo pudo verse comprometida la biblioteca en primer lugar. Y la respuesta a esa pregunta está sobre todo en las prácticas de desarrollo de Ledger.

En general, las empresas que desarrollan software cuentan con un proceso para garantizar que solo las personas autorizadas puedan publicar nuevas versiones de su software, y aplican 2FA (autenticación de dos factores) obligatoria en sus sistemas de despliegue. Esto garantiza que, aunque la cuenta de un desarrollador se vea comprometida, el atacante no pueda publicar una versión maliciosa del software.

Ledger ha confirmado en su comunicado más reciente que cuenta con estas prácticas. Sin embargo, también usaba claves de API para desplegar en NPM, y estas se saltan el requisito de 2FA. Esto significaba que, si una de esas claves de API se veía comprometida, el atacante podía publicar una versión maliciosa del software sin necesidad de 2FA.

En este caso, el atacante pudo obtener una de esas claves de API al comprometer una clave que pertenecía a un desarrollador que ya no trabajaba para Ledger. Esto significa que Ledger no revocó correctamente la clave de API cuando el desarrollador dejó la empresa, lo que permitió al atacante publicar una versión maliciosa del software usando la clave de API de este exempleado.

## Lecciones Aprendidas

El hackeo de Ledger Connect Kit fue una gran llamada de atención para toda la industria cripto. Hoy se ha visto comprometida la biblioteca de Ledger, pero mañana podría ser otra biblioteca distinta. Y podría volver a ser una biblioteca de la que dependa Revoke.cash. Entonces, ¿qué podemos aprender de este hackeo?

### Lo que Hicimos Bien

En cuanto nos avisaron del hackeo, actuamos de inmediato para evitar que se viera afectado ningún usuario nuevo. Bloqueamos el sitio web detrás de una pantalla de autenticación, lo que impedía que nuevos usuarios accedieran a él. También informamos a nuestros usuarios del hackeo mediante anuncios en Twitter y Discord. Después empezamos a investigar el hackeo para averiguar qué había pasado y cómo solucionarlo.

::img{src="/assets/images/blog/2023/ledger-connect-kit-hack-retrospective/revokecash-tweet.png" alt="Revoke.cash Tweet" width="1334" height="593"}

Mientras trabajábamos en eliminar la dependencia afectada, también nos aseguramos de hablar con nuestra comunidad en Twitter Spaces para dar nuestra versión de lo ocurrido. Creemos que nuestra rápida actuación y nuestra transparencia ayudaron a evitar pérdidas mucho mayores. Y seguiremos siendo transparentes sobre lo que pasó y sobre lo que estamos haciendo para solucionarlo.

Tras aproximadamente una hora fuera de servicio, pudimos eliminar la dependencia afectada y volver a desplegar el sitio web. Así, los usuarios pudieron acceder de nuevo al sitio web y revocar cualquier autorización afectada. Para que quede claro: **Revoke.cash vuelve a ser seguro**.

### Lo que Deberíamos Haber Hecho Mejor

Aunque ya hemos mencionado que fijamos las versiones de nuestras dependencias de NPM, no nos dimos cuenta de que la biblioteca `ledger-connect-kit` no se podía fijar debido a su mecanismo de distribución. Esto significaba que siempre estábamos usando la última versión de la biblioteca, y nos vimos afectados de inmediato cuando se publicó la versión maliciosa.

Y aunque Ledger no debería haber publicado su biblioteca de esta manera, nosotros tampoco deberíamos haberla usado. Deberíamos habernos dado cuenta de que el mecanismo de distribución de esta biblioteca era un riesgo de seguridad. Y deberíamos haber buscado otra forma de conectarnos a los dispositivos Ledger.

### Lo que Haremos de Forma Diferente

La mayor lección que podemos sacar de esto es que hay que tener muchísimo cuidado con las bibliotecas que usamos. Y aunque es muy difícil evitar por completo los ataques a la cadena de suministro, hay cosas que los desarrolladores pueden hacer para mitigar el riesgo. La más importante de ellas es fijar las versiones de las dependencias que usamos.

Pero como esta biblioteca en concreto se cargaba desde una CDN en lugar de empaquetarse con la aplicación, tenemos que ir un paso más allá: tenemos que evitar usar bibliotecas que se distribuyan de esta manera. Y eso significa que no volveremos a añadir la biblioteca `ledger-connect-kit` a Revoke.cash hasta que podamos hacerlo sin usar la CDN. Ledger ha confirmado que está trabajando en una solución para esto.

Ahora mismo estamos trabajando en auditar a fondo el resto de nuestras dependencias para no usar ninguna biblioteca que pueda verse comprometida de la misma manera, y nos estamos asegurando de que todas nuestras dependencias se empaqueten con el resto de nuestro código. Y seguiremos haciéndolo en el futuro para garantizar que no somos vulnerables a los ataques a la cadena de suministro.

## Usuarios Afectados

Aunque pudimos evitar pérdidas mucho mayores al bloquear el sitio web detrás de una pantalla de autenticación, algunos usuarios sí se vieron afectados. Sabemos que el único intervalo de tiempo en el que los usuarios pudieron verse afectados fue **entre las 11\:00 y las 13\:00 UTC del 14 de diciembre**.

Incluso dentro de ese intervalo, solo se vieron afectados ciertos usuarios. Según nuestra investigación, los usuarios que ya tenían su cartera conectada de visitas anteriores a Revoke.cash no se vieron afectados. Además, el script del hacker falló para muchos usuarios, lo que significa que ellos tampoco se vieron afectados.

::img{src="/assets/images/blog/2023/ledger-connect-kit-hack-retrospective/exploit-checker.png" alt="Exploit Checker" width="2600" height="1463"}

Si quieres comprobar si los estafadores _todavía_ tienen acceso a tus fondos, puedes usar el [Comprobador de Exploits](/exploits/ledger-connect-kit) de Revoke.cash. Si estás afectado, verás un mensaje de advertencia y se te indicará que revoques las autorizaciones afectadas. Si no estás afectado, verás un mensaje de confirmación y podrás estar tranquilo, porque tus fondos estarán a salvo de aquí en adelante.

Debido al gran alcance del exploit, es imposible determinar cuáles de las víctimas se vieron comprometidas en Revoke.cash y cuáles en otros sitios web. Por eso, lamentablemente, no vemos viable que Revoke.cash u otros sitios web afectados compensen directamente a los usuarios afectados.

**Ledger ha declarado que compensará a todas las víctimas del exploit**, y aplaudimos que lo haga. Recomendamos a los usuarios afectados que [contacten con el soporte de Ledger](https://support.ledger.com/hc/en-us/articles/4423020306705-Contact-Us?support=true) sobre este asunto.

## Conclusión

Lamentamos profundamente que esto les haya ocurrido a nuestros usuarios y a los usuarios de otros sitios web populares de criptomonedas. Entendemos que Revoke.cash es una herramienta en la que muchos usuarios confían para mantener sus fondos a salvo, y nunca debería haberse visto comprometida. Aunque no fuimos directamente responsables de la biblioteca comprometida, sí lamentamos que nuestro uso de la biblioteca haya afectado a nuestros usuarios de esta manera. Y por ello lo sentimos de verdad.

Esperamos que nuestra rápida actuación y nuestra transparencia durante todo este proceso demuestren que estamos comprometidos con la seguridad de nuestros usuarios. Y seguiremos haciendo todo lo que esté en nuestra mano para mantener a nuestros usuarios a salvo en el futuro. También seguiremos siendo transparentes sobre cualquier problema y sobre lo que estamos haciendo para solucionarlo.
