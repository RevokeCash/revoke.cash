---
title: 'Actualización Mensual: Diciembre de 2023'
description: En diciembre, Dries se unió a nuestro equipo como ingeniero de software a tiempo parcial. Este mes también hubo varios exploits, entre ellos el de Ledger Connect Kit, que afectó a Revoke.cash. Hemos dedicado tiempo en redes sociales a informar y a explicar lo que pasó.
date: 2023-12-31
author: Rosco Kalis
---

# Actualización Mensual: Diciembre de 2023

En diciembre, Dries se unió a nuestro equipo como ingeniero de software a tiempo parcial y nos ayudará con el desarrollo de Revoke.cash. Dries es amigo del equipo desde hace mucho tiempo y estamos muy contentos de tenerlo a bordo. A mediados de mes, varios exploits sacudieron el mundo cripto, entre ellos el de Ledger Connect Kit, que también afectó a Revoke.cash. Hemos dedicado bastante tiempo a explicar lo que pasó en redes sociales.

## Novedad: el Blog de Revoke.cash

Creamos nuestra sección Aprender a principios de este año, en junio. La creamos para ayudar a la gente a entender mejor el mundo cripto, la seguridad de las carteras y el papel de Revoke.cash. Muchos usuarios han leído esta sección Aprender desde que la publicamos, pero nos faltaba un lugar para compartir noticias y novedades.

::img{src="/assets/images/blog/2023/monthly-update-december/blog.jpg" alt="The Revoke.cash Blog" width="1600" height="720"}

Por eso creamos este blog. Lo usaremos para compartir novedades sobre Revoke.cash, pero también nuestras reflexiones sobre el mundo cripto y la seguridad de las carteras. Hemos publicado de forma retroactiva las actualizaciones mensuales del último año, y seguiremos publicándolas de ahora en adelante. Esperamos que esto ayude a los usuarios interesados a estar al día de lo que hacemos.

## El Equipo de Revoke.cash Crece

Quienes han seguido la trayectoria de Revoke.cash saben que empezó en 2019 como mi proyecto personal (soy Rosco), al que me dedicaba en mi tiempo libre, y que en 2022 se convirtió en mi trabajo a tiempo completo. Y aunque el proyecto ha crecido mucho, la mayor parte del trabajo de la empresa lo sigo haciendo yo solo. Esto incluye el desarrollo, el marketing, el soporte y todo lo demás que conlleva dirigir una empresa.

::img{src="/assets/images/about/revoke-team.png" alt="The Revoke.cash Team" width="1280" height="720"}

Pero a partir de este mes tendremos más ayuda en la parte de desarrollo. [Dries](https://twitter.com/Steen3S), amigo del equipo desde hace mucho tiempo, se ha unido a nosotros como ingeniero de software a tiempo parcial. Dries nos ayudará con el desarrollo de Revoke.cash y estamos muy contentos de tenerlo a bordo.

Dries ya había trabajado antes como freelance para Revoke.cash, y fue él quien creó el Comprobador de Exploits de Revoke.cash, una herramienta que desde entonces ha usado mucha gente para comprobar si sus carteras se vieron afectadas por exploits y hackeos.

## Correcciones y Mejoras

El final del año siempre es un buen momento para dedicarse a eliminar algunos errores más, y eso es justo lo que hicimos. Entre otras correcciones, solucionamos problemas que arrastrábamos desde hacía tiempo con nuestra integración de Avalanche, problemas igual de antiguos con carteras muy activas y problemas con ciertos tokens que no siguen correctamente los estándares de tokens. También trasladamos nuestro DNS a Cloudflare, lo que ayudará con la caché y el rendimiento de ahora en adelante.

## Hackeo de Ledger Connect Kit

El 14 de diciembre, unos actores maliciosos lograron comprometer una popular biblioteca que se usa para conectarse con las carteras Ledger. Esta biblioteca la usaban muchas aplicaciones, entre ellas SushiSwap y Revoke.cash. En cuanto supimos del exploit, desconectamos nuestro sitio web y pudimos eliminar de él la biblioteca afectada.

La mayoría de los sitios web afectados pudieron actuar con rapidez y eliminar la biblioteca afectada. Ledger también respondió rápido y publicó una nueva versión de la biblioteca que corregía el exploit. Aun así, los usuarios de criptomonedas perdieron unos 600.000 dólares en el exploit. Hemos publicado un [comunicado completo en nuestro blog](/blog/2023/ledger-connect-kit-hack-retrospective) que explica en detalle lo que pasó y qué lecciones se pueden aprender de este suceso.

## Nuevos Exploits

Diciembre todavía se guardaba alguna locura más en la manga. Solo dos días después del hackeo de Ledger Connect Kit, se produjeron dos exploits aún mayores. El día 16, los usuarios del popular mercado de NFT NFT Trader perdieron NFT por valor de cerca de 3 millones de dólares, en su mayoría Bored Apes. Y el día 17, los usuarios del protocolo de fraccionamiento de NFT Flooring perdieron NFT por valor de cerca de 2 millones de dólares. Hemos creado comprobadores de exploits para estos casos, así que puedes ver si te afectan a continuación.

- [Hackeo de Ledger Connect Kit](/exploits/ledger-connect-kit)
- [Hackeo de NFT Trader](/exploits/nfttrader)
- [Hackeo de Flooring Protocol](/exploits/flooring)
