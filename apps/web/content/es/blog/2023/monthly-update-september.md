---
title: 'Actualización Mensual: Septiembre de 2023'
description: En septiembre lanzamos algunas funciones bastante importantes. La principal es la incorporación de información de precios, que permite a los usuarios conocer el valor en riesgo real de sus autorizaciones. También actualizamos nuestro código para usar Wagmi v1 y Viem.
date: 2023-09-30
author: Rosco Kalis
---

# Actualización Mensual: Septiembre de 2023

En septiembre lanzamos algunas funciones bastante importantes. La principal es la incorporación de información de precios, que permite a los usuarios conocer el valor en riesgo real de sus autorizaciones. También migramos nuestro código a Wagmi v1 y Viem, lo que nos facilitará añadir nuevas funciones y además debería traer algunas mejoras de rendimiento. Sigue leyendo para saber más sobre lo que hemos estado haciendo en septiembre.

## Información de Precios y Salud de la Cartera

El lanzamiento más importante de este mes es la incorporación de información de precios y de salud de la cartera. Esta información está disponible en el panel de autorizaciones y permite a los usuarios conocer el valor en riesgo real de sus autorizaciones. Es un paso importante para ayudar a los usuarios a entender los riesgos de sus autorizaciones y a tomar mejores decisiones.

::img{src="/assets/images/blog/2023/monthly-update-september/wallet-health.jpg" alt="Pricing Information & Wallet Health" width="2450" height="1200"}

Si eres un usuario activo de criptomonedas, no es raro tener una docena o más de autorizaciones de tokens, y puede ser difícil saber cuáles hay que revocar. En los próximos meses queremos centrarnos en darte más información sobre los riesgos de tus autorizaciones y ayudarte a tomar mejores decisiones. La información de precios y de salud de la cartera es el primer paso en esa dirección.

## Refactorización y Migración a Viem

Revoke.cash lleva bastante tiempo usando [Wagmi](https://wagmi.sh/), que nos permite comunicarnos fácilmente con todas las redes que admitimos. Pero el equipo que está detrás de Wagmi lanzó hace poco la biblioteca [Viem](https://viem.sh/), que hace aún más fácil crear aplicaciones sobre Wagmi. Así que, aunque esperamos un poco para asegurarnos de que Viem era estable, este mes decidimos migrar nuestro código a Viem y a la última versión de Wagmi.

Migrar todo nuestro código a Viem y a la última versión de Wagmi fue una tarea enorme, pero nos facilitará añadir nuevas funciones en el futuro y también debería traer mejoras de rendimiento. Durante el paso a Viem también refactorizamos muchas otras partes de nuestro código, un trabajo que igualmente se centró en conseguir mejoras de rendimiento y en mejorar la experiencia de desarrollo.

## Nueva Estafa: Enmascaramiento de Red

Este mes nos enteramos de una nueva estafa que intenta robar los fondos de los usuarios "enmascarando" la red seleccionada en una cartera. Los estafadores envían una solicitud de "añadir red" para redes que ya existen, pero con un nombre diferente.

::img{src="/assets/images/blog/2023/monthly-update-september/add-scam-network.jpg" alt="Add a Scam Network" width="2744" height="1544"}

Después envían a la cartera una solicitud de transacción para esta nueva red, de modo que parece que el usuario está enviando una transacción sin importancia, cuando en realidad puede estar enviando todo su saldo de ETH o BNB al estafador.

::img{src="/assets/images/blog/2023/monthly-update-september/scam-transaction.jpg" alt="Scam Transaction" width="2744" height="1544"}

Conviene tener presente esta estafa, pero se puede evitar comprobando siempre el nombre de la red en tu cartera antes de enviar una transacción. Y las carteras también pueden ayudar a prevenirla mostrando las advertencias adecuadas cuando se añade una red que ya existe con un nombre diferente.

## Nuevas Redes Compatibles

Aunque ya admitimos cerca de 50 redes blockchain diferentes, siempre buscamos añadir más. Y en septiembre añadimos compatibilidad con 12 redes nuevas, con lo que el total supera las 60.

Nuevas redes principales:

- [Shibarium](/token-approval-checker/shibarium)
- [Shimmer](/token-approval-checker/shimmer)
- [Rollux](/token-approval-checker/rollux)
- [XDC](/token-approval-checker/xdc)
- [Bitgert](/token-approval-checker/bitgert)
- [Milkomeda C1](/token-approval-checker/milkomeda-c1)
- [Elastos](/token-approval-checker/elastos)
- [Velas](/token-approval-checker/velas)
- [KardiaChain](/token-approval-checker/kardiachain)
- [Pego](/token-approval-checker/pego)
- [WEMIX](/token-approval-checker/wemix)
- [MaxxChain](/token-approval-checker/maxxchain)

Nueva red de prueba:

- [Scroll Sepolia](/token-approval-checker/scroll-sepolia)

Por desgracia, este mes también hemos tenido que retirar la compatibilidad con SmartBCH y Godwoken por la falta de infraestructura fiable para estas redes.
