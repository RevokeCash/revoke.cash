---
title: 'Actualización Mensual: Mayo de 2023'
description: En mayo lanzamos muchas funciones nuevas, como nuestro nuevo Comprobador de Exploits, que te dice rápidamente si estás expuesto a exploits cripto, la posibilidad de cancelar / invalidar firmas offchain y traducciones a nuevos idiomas.
date: 2023-05-31
author: Rosco Kalis
---

# Actualización Mensual: Mayo de 2023

En mayo lanzamos muchas funciones nuevas, como nuestro nuevo Comprobador de Exploits, que te dice rápidamente si estás expuesto a exploits cripto. También añadimos la posibilidad de cancelar / invalidar firmas offchain, algo que puede ser útil si te das cuenta de que has firmado algo en un sitio web de phishing. Además, ampliamos nuestros esfuerzos de internacionalización con traducciones al japonés y al ruso. Sigue leyendo para saber más sobre lo que hicimos en mayo.

## Comprobador de Exploits

En abril vimos cómo SushiSwap sufría un exploit de más de tres millones de dólares, con los fondos autorizados en riesgo. Este exploit sacudió a la comunidad cripto e hizo que miles de usuarios acudieran en masa a Revoke.cash para comprobar si estaban en riesgo. Durante aquellos momentos difíciles nos dimos cuenta de que teníamos que facilitar a los usuarios la tarea de comprobar si estaban en riesgo. Así que en mayo lanzamos nuestro Comprobador de Exploits.

::img{src="/assets/images/blog/2023/monthly-update-may/sushiswap-exploit-checker.png" alt="SushiSwap Exploit Checker" width="2519" height="1417"}

La inspiración para este comprobador de exploits vino de nuestros amigos de [ScamSniffer](https://www.scamsniffer.io/), que nos habían pedido una forma de añadir filtros personalizados a Revoke.cash que pudieran compartir con sus usuarios. Era una gran idea, pero permitir ese nivel de flexibilidad puede traer algunos problemas de seguridad. Así que decidimos partir de esta idea y crear una forma de que los usuarios comprobaran si estaban en riesgo por un exploit concreto.

Para ello contamos con la ayuda de nuestro amigo [Dries](https://twitter.com/Steen3S), que hizo la mayor parte del trabajo duro para hacer realidad esta función. Después de programar la nueva función, también dedicamos mucho tiempo a rebuscar entre años y años de tuits, entradas de blog y artículos para encontrar todos los exploits basados en autorizaciones que pudimos. Luego los añadimos al Comprobador de Exploits, para que los usuarios pudieran comprobar si estaban en riesgo por estos exploits.

## Cancelar Firmas

Una pregunta que nos hacen a menudo es si es posible cancelar firmas offchain. Y la respuesta no está tan clara. Depende del tipo de firma, y cada tipo de firma tiene sus propias reglas. Además, como estas firmas son offchain, no hay forma de saber si has firmado alguna. Estos problemas hacen que sea bastante difícil cancelar firmas offchain.

::img{src="/assets/images/blog/2023/monthly-update-may/cancel-signatures.png" alt="Cancel Signatures" width="1620" height="1172"}

Nuestra nueva pestaña de firmas en el Panel de Aprobaciones te permite cancelar dos tipos de firmas que los sitios web de phishing usan a menudo. La primera es la firma _Permit_, que se puede usar para conceder autorizaciones de tokens con una firma sin gas. Las segundas son las firmas de mercados, que autorizan transferencias de activos para tokens y NFT con autorizaciones activas en mercados como OpenSea y Blur.

Aunque hemos añadido esta función, por desgracia seguimos sin poder ofrecer un resumen de todas las firmas que has firmado, porque no están disponibles onchain. Así que tendrás que determinar por tu cuenta si has firmado alguna de estas firmas. Recomendamos usar esta función solo si estás seguro de que has firmado una firma que quieres cancelar. Aunque cancelar firmas sin necesidad no es peligroso, sí cuesta gas cada vez que lo haces.

## Traducciones al Ruso y al Japonés

El mundo cripto es una industria increíblemente global y diversa. Y después de asistir a Devcon en Colombia el año pasado, nos dimos cuenta de que teníamos que hacer más para apoyar a nuestros usuarios internacionales, así que empezamos con traducciones al español y al chino. Y para continuar con nuestros esfuerzos de internacionalización, este mes añadimos traducciones al ruso y al japonés. Si hay algún idioma que te gustaría que admitiéramos, háznoslo saber.

## Nuevas Redes Compatibles

Aunque ya admitimos más de 40 redes blockchain diferentes, siempre buscamos añadir más. Y en mayo añadimos compatibilidad con 1 red nueva.

- [Wanchain](/token-approval-checker/wanchain)
