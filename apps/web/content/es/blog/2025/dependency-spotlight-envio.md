---
title: 'Dependencia Destacada: Envio'
description: Construimos Revoke.cash a hombros de gigantes. Sin los servicios y las herramientas de los que dependemos, no podríamos ofrecer el servicio que tenemos hoy. Envio es el servicio de indexación más rápido y fiable del mercado.
date: 2025-08-04
author: Rosco Kalis
---

# Dependencia Destacada: Envio

Construimos Revoke.cash a hombros de gigantes. Sin los servicios y las herramientas de los que dependemos, no podríamos ofrecer el servicio que tenemos hoy. En esta serie de artículos del blog destacaremos algunos de los servicios y las herramientas de los que dependemos, y cómo nos ayudan a construir Revoke.cash.

::img{src="/assets/images/blog/2025/dependency-spotlight-envio/cover.jpg" alt="Envio" width="1200" height="630"}

Para crear un servicio como Revoke.cash necesitamos procesar muchos datos, porque revisamos el historial completo de transacciones de los usuarios para determinar el estado actual de sus autorizaciones de tokens. Son muchos datos que procesar y muchos datos que almacenar. Usamos varios servicios que nos ayudan con esto, y Envio es uno de los más importantes.

## ¿Qué es Envio?

[Envio](https://envio.dev) es el servicio de indexación de código abierto más rápido y fiable para Ethereum y más de 70 cadenas adicionales. Ofrece dos formas distintas de indexar o consultar datos: HyperIndex y HyperSync. HyperIndex resulta especialmente útil cuando quieres indexar unos contratos concretos, mientras que HyperSync es útil cuando quieres analizar un abanico muy amplio de datos onchain.

Por la naturaleza de los datos que tenemos que procesar, usamos HyperSync para consultar los datos que necesitamos. Esto nos ha permitido admitir varias cadenas que de otro modo no habríamos podido admitir y ha mejorado mucho el rendimiento en otras tantas cadenas.

Si quieres experimentar con HyperSync, puedes probar el nuevo [HyperSync Builder](https://builder.hypersync.xyz).
