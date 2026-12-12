---
title: 'Actualización Mensual: Enero de 2024'
description: En enero nos centramos sobre todo en conseguir más colaboradores de código abierto. Añadimos muchas etiquetas "good first issue" nuevas a nuestro repositorio de GitHub y estamos participando en el reto de código abierto 30 Days of Web3.
date: 2024-01-31
author: Rosco Kalis
---

# Actualización Mensual: Enero de 2024

En enero nos centramos sobre todo en intentar atraer a más colaboradores de código abierto a nuestro repositorio, algo que queremos seguir haciendo durante el resto de 2024. Añadimos muchas etiquetas "good first issue" nuevas a nuestro repositorio de GitHub para que a los nuevos colaboradores les resulte más fácil encontrar un buen punto de partida, y estamos participando en el reto de código abierto 30 Days of Web3. Si quieres participar, echa un vistazo a nuestro [repositorio de GitHub](https://github.com/RevokeCash/revoke.cash).

## 30 Days of Web3

En enero dimos comienzo al reto [30 Days of Web3](https://onchainsquad.com/onchainsquad.com/hackathons/30-days-of-web3/). Es un reto para que los proyectos de código abierto consigan más colaboradores y para ayudar a los nuevos colaboradores a dar sus primeros pasos. Estamos participando en este reto y tenemos muchas ganas de ver lo que podemos conseguir.

Ya hemos recibido algunas pull requests de nuevos colaboradores con funciones y mejoras estupendas. La primera que fusionamos añadía una función de "búsqueda" a los menús desplegables de selección de red ([#180](https://github.com/RevokeCash/revoke.cash/pull/180)). Así es más fácil encontrar la red que buscas cuando tienes muchas redes entre las que elegir. Otra pull request que fusionamos añadía un indicador para las autorizaciones antiguas ([#177](https://github.com/RevokeCash/revoke.cash/pull/177)). Y todavía hay algunas [pull requests en curso](https://github.com/RevokeCash/revoke.cash/pulls?q=is%3Apr+is%3Aopen+sort%3Aupdated-desc).

El reto 30 Days of Web3 se prolonga hasta febrero, así que esperamos fusionar algunas pull requests más el mes que viene. Y esperamos seguir atrayendo a nuevos colaboradores a nuestro repositorio durante el resto de 2024, así que trabajaremos para acompañar a los nuevos desarrolladores en sus primeras contribuciones. Si quieres participar, echa un vistazo a nuestro [repositorio de GitHub](https://github.com/RevokeCash/revoke.cash).

## Resultados de Optimism RetroPGF

En noviembre participamos en el programa de subvenciones Optimism RetroPGF. Se presentaron cientos de proyectos, y más de 100 jueces distintos (o badgeholders) revisaron las solicitudes para asignar las subvenciones. Acabamos entre los 50 mejores de todos los proyectos y recibimos una subvención de cerca de 150.000 tokens OP.

::img{src="/assets/images/blog/2024/monthly-update-january/optimism-retropgf.jpg" alt="Optimism RetroPGF Grant" width="1600" height="900"}

Los programas como Optimism RetroPGF son una enorme bendición para proyectos de bienes públicos gratuitos y de código abierto como el nuestro. Estamos muy agradecidos por el apoyo, y esta subvención nos ayudará a seguir desarrollando Revoke.cash y a que siga siendo gratuito para todo el mundo.

## Correcciones y Mejoras

Además de guiar a nuestros colaboradores más recientes, también hicimos algunas mejoras en nuestro sitio web y en nuestros servicios de backend. Una de las actualizaciones más importantes fue trasladar gran parte de nuestras etiquetas de gastadores y de la información de tokens a un nuevo alojamiento en la nube que permite una mejor caché y un mejor rendimiento. Esto debería hacer que nuestro sitio web sea más rápido y más fiable.

## Nuevo Exploit

En enero vimos un gran exploit, el hackeo de Socket. Este exploit afectó a todos los usuarios que tenían autorizaciones de tokens activas para el protocolo de puentes entre cadenas [Socket](https://socket.tech). Muchos puentes entre cadenas, entre ellos Bungee y Rainbow Wallet, usaban este protocolo internamente. Hemos creado un comprobador de exploits para este caso, así que puedes ver si te afecta a continuación.

- [Hackeo de Socket](/exploits/socket)

## Nuevas Redes Compatibles

Aunque ya admitimos más de 60 redes blockchain diferentes, siempre buscamos añadir más. Y en enero añadimos compatibilidad con 5 redes nuevas, con lo que el total supera las 70.

Nuevas redes principales:

- [ZKFair](/token-approval-checker/zkfair)
- [EOS EVM](/token-approval-checker/eos-evm)
- [Bitrock](/token-approval-checker/bitrock)
- [GoldX](/token-approval-checker/goldx)
- [Kroma](/token-approval-checker/kroma)

Nuevas redes de prueba:

- [Ethereum Holesky](/token-approval-checker/ethereum-holesky)
- [Optimism Sepolia](/token-approval-checker/optimism-sepolia)
- [Arbitrum Sepolia](/token-approval-checker/arbitrum-sepolia)
- [zkSync Sepolia](/token-approval-checker/zksync-sepolia)
- [Taiko Katla](/token-approval-checker/taiko-katla)
