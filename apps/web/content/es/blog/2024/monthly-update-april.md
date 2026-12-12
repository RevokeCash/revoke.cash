---
title: 'Actualización Mensual: Abril de 2024'
description: Abril fue un mes de limpieza y refactorización. Aunque en marzo ya hicimos refactorizaciones importantes, en abril todavía nos quedaba mucho por hacer. También tomamos la difícil decisión de eliminar algunas funciones para dejar sitio a las novedades que están por llegar.
date: 2024-04-30
author: Rosco Kalis
---

# Actualización Mensual: Abril de 2024

Abril fue un mes de limpieza y refactorización. Aunque en marzo ya hicimos refactorizaciones importantes, en abril todavía nos quedaba mucho por hacer. También tomamos la difícil decisión de eliminar algunas funciones para dejar sitio a las novedades que están por llegar.

## Eliminamos la Puntuación de Salud de la Cartera

Añadimos la Puntuación de Salud de la Cartera en colaboración con Nefture el pasado septiembre, pero este mes hemos tomado la decisión de eliminarla. El motivo principal es que creemos que, en su versión actual, la Puntuación de Salud de la Cartera plantea más preguntas de las que responde.

Sí creemos que ofrecer este tipo de información es muy importante. Por eso estamos trabajando en un sustituto que ofrecerá información más práctica sobre cada autorización de tokens. Creemos que iterar y experimentar con este tipo de funciones es importante para dar con la solución adecuada, así que no nos arrepentimos de haber probado la Puntuación de Salud de la Cartera, y esperamos poder ofrecer algo nuevo pronto.

## Eliminamos la Sección de Patrocinadores

También eliminamos la sección de Patrocinadores de nuestro sitio web. Lanzamos nuestro programa de patrocinios hace algo más de un año, y estamos muy agradecidos a todos los patrocinadores que nos han apoyado. Sin embargo, no había suficiente interés por parte de nuevos patrocinadores para mantener el programa en marcha, así que decidimos eliminarlo y centrarnos en otras formas de financiar nuestro proyecto.

Estas son todas las empresas que nos patrocinaron durante el último año en nuestro programa de patrocinios: [Boring Security](https://boringsecurity.com/), [PREMINT](https://www.premint.xyz/), [Vulcan](https://www.vulcan.xyz/), [Earni.fi](https://earni.fi/), [Brave Wallet](https://brave.com/wallet/), [Swap.kiwi](https://swap.kiwi/), [Mintify](https://mintify.xyz/) y [Layer3](https://layer3.xyz/).

## Correcciones, Mejoras y Refactorización

En marzo hicimos una gran refactorización, pero por desgracia el trabajo aún no estaba terminado. Todavía quedaba mucho trabajo de refactorización _muy_ importante, porque llevábamos aplazando la actualización de Next.js desde que el año pasado salió su nuevo App Router. Pero en abril por fin decidimos lanzarnos. Cualquier desarrollador que haya trabajado con Next.js sabe que esta actualización no es poca cosa, y nos costó especialmente conseguir que nuestro sistema de internacionalización funcionara con el nuevo App Router.

## Nuevos Exploits

En abril vimos dos exploits basados en autorizaciones, y por suerte ninguno fue tan grande como algunos de los que hemos visto en el pasado. El DEX de perpetuos Merkle sufrió un exploit en el que se perdieron 20.000 dólares en fondos de usuarios, mientras que el DEX entre cadenas Magpie sufrió un exploit de 130.000 dólares.

- [Hackeo de Merkle](/exploits/merkle)
- [Hackeo de Magpie](/exploits/magpie)

## Nuevas Redes Compatibles

Aunque ya admitimos más de 90 redes blockchain diferentes, siempre buscamos añadir más. En abril añadimos compatibilidad con 1 red nueva, RSS3 VSL.

Nuevas redes principales:

- [RSS3 VSL](/token-approval-checker/rss3-vsl)

Nuevas redes de prueba:

- [RSS3 VSL Testnet](/token-approval-checker/rss3-vsl-testnet)
