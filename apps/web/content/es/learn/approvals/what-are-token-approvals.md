---
title: ¿Qué son las Autorizaciones de Tokens?
description: Las autorizaciones de tokens se utilizan para dar permiso a un contrato inteligente para que gaste tus tokens en tu nombre. Aprende más sobre las autorizaciones de tokens.
date: 2023-05-25
---

# ¿Qué son las Autorizaciones de Tokens?

Las autorizaciones de tokens se utilizan para dar permiso a un contrato inteligente para que gaste tus tokens en tu nombre. Se trata de un patrón común utilizado por los exchanges descentralizados, los protocolos de préstamos y otras aplicaciones descentralizadas. Por ejemplo, si quieres operar con tus tokens en un exchange descentralizado, tendrás que dar permiso al exchange para intercambiar esos tokens en tu nombre.

Las autorizaciones de tokens también se usan con los NFT. Por ejemplo, si quieres vender tu NFT en un marketplace, tendrás que dar permiso al marketplace para transferir tu NFT en tu nombre. O si quieres usar tu NFT como garantía de un préstamo, tendrás que dar permiso al protocolo de préstamos para transferir tu NFT en tu nombre.

## ¿Cómo Funcionan las Autorizaciones de Tokens?

En la mayoría de los contratos inteligentes de [tokens fungibles](/learn/basics/what-are-tokens) y [NFT](/learn/basics/what-are-nfts) estándar hay un _mapping_ que lleva el registro de todas las autorizaciones que ha concedido un usuario, a quién se las ha concedido y por qué cantidad o para qué activos. Cada vez que concedes o revocas una de estas autorizaciones, este mapping se actualiza.

Cuando un contrato intenta gastar tus tokens en tu nombre, el contrato inteligente del token consulta este mapping para ver si el gastador tiene permiso para gastar los tokens. Si lo tiene, los tokens se gastan. Si no lo tiene, la transacción falla.

### Autorizaciones de Tokens Fungibles

En el caso de los tokens fungibles, los contratos inteligentes contienen una función `approve()` para conceder a otra dirección la autorización de gastar tus tokens en tu nombre. Esta función recibe dos parámetros: la dirección del gastador y la cantidad de tokens. Para revocar una autorización se vuelve a llamar a `approve()` con los mismos parámetros, pero con la cantidad establecida en 0.

Por ejemplo, si quieres conceder a un exchange descentralizado la autorización de gastar 1000 USDC en tu nombre, llamarías a `approve()` de esta forma:

::img{src="/assets/images/learn/approvals/what-are-token-approvals/erc20-approve.png" alt="Approve USDC" width="1152" height="714"}

### Autorizaciones de NFT

En el caso de los NFT, hay dos tipos diferentes de autorizaciones: limitadas e ilimitadas. Las autorizaciones limitadas se usan para dar permiso a un contrato inteligente para transferir un NFT concreto (con un ID concreto). Las autorizaciones ilimitadas se usan para dar permiso a un contrato inteligente para transferir cualquier NFT de una colección. Las autorizaciones limitadas solo se pueden conceder a una dirección a la vez, y por eso la mayoría de los marketplaces de NFT usan autorizaciones ilimitadas.

#### Autorizaciones Limitadas de NFT

Para las autorizaciones limitadas, los contratos de NFT contienen una función `approve()` para conceder a otra dirección la autorización de transferir un NFT concreto en tu nombre. Esta función recibe dos parámetros: la dirección del gastador y el ID del NFT. Para revocar esta autorización se vuelve a llamar a `approve()` con los mismos parámetros, pero con el gastador establecido en `0x000...`. Este tipo de autorización también se revoca automáticamente cuando el NFT se transfiere.

Por ejemplo, si quieres conceder a OpenSea la autorización de transferir tu Pudgy Penguin con el ID 4420 en tu nombre, llamarías a `approve()` de esta forma:

::img{src="/assets/images/learn/approvals/what-are-token-approvals/erc721-approve.png" alt="Approve Pudgy Penguins 4420" width="1146" height="508"}

#### Autorizaciones Ilimitadas de NFT

Para las autorizaciones ilimitadas, los contratos de NFT contienen una función `setApprovalForAll()` para conceder a otra dirección la autorización de transferir cualquier NFT de una colección en tu nombre. Esta función recibe dos parámetros: la dirección del gastador y un valor true/false. Para autorizar se llama a `setApprovalForAll()` con el parámetro `true`, mientras que para revocar se usa el parámetro `false`.

Por ejemplo, si quieres conceder a OpenSea la autorización de transferir cualquier NFT de tu colección en tu nombre, llamarías a `setApprovalForAll()` de esta forma:

::img{src="/assets/images/learn/approvals/what-are-token-approvals/erc721-setApprovalForAll.png" alt="Approve All Pudgy Penguins" width="1150" height="498"}

### Autorizaciones de Tokens Semifungibles

Los tokens semifungibles son un tipo especial de NFT que se puede usar para representar varias copias del mismo activo. Como puedes imaginar, estos tokens tienen mucho en común con los NFT, así que su sistema de autorizaciones también se parece mucho. La mayor diferencia es que los tokens semifungibles tienen una función `setApprovalForAll()`, pero no una función `approve()`.

## Riesgos de las Autorizaciones de Tokens

Las autorizaciones de tokens son una parte fundamental del ecosistema de los contratos inteligentes. Sin ellas, muchas aplicaciones DeFi no serían posibles. Pero las autorizaciones de tokens también tienen riesgos. Si das permiso a un contrato inteligente para gastar tus tokens, puede gastarlos en cualquier momento. Así que si el contrato inteligente sufre un hackeo o es malicioso, te pueden robar los tokens.

### Exploits de Contratos Inteligentes

Uno de los riesgos de las autorizaciones de tokens es que el contrato inteligente al que concedes la autorización puede ser hackeado. Incluso los proyectos consolidados pueden ser víctimas de un hackeo, como vimos con el [exploit de SushiSwap](/exploits/sushiswap) en abril de 2023. En estos casos, los hackers pueden llegar a robar tokens de tu cartera si has concedido alguna autorización al contrato inteligente hackeado.

Para ayudar a combatir esto, creamos nuestro [comprobador de exploits](/exploits), que contiene una lista de exploits conocidos de contratos inteligentes. Puedes usar esta herramienta para comprobar si tienes autorizaciones activas a contratos inteligentes que han sufrido un exploit.

### Estafas y Ataques de Phishing

Además de los hackeos a proyectos legítimos, en el mundo cripto también hay muchas estafas y ataques de phishing. Estas estafas suelen usar las autorizaciones para robarte el dinero. Algunas estafas de phishing habituales que usan autorizaciones son:

1. **Autorización Directa a un Estafador**: Un estafador te engaña para que autorices un contrato inteligente que él controla, lo que le permite llevarse el dinero directamente de tu cartera.
2. **Listados en Marketplaces de NFT**: Un estafador te engaña para que firmes un mensaje que pone tus activos a la venta en un marketplace de NFT por 0 ETH, lo que le permite "comprar" tus NFT por 0 ETH.

Extensiones como la [extensión de Revoke](https://chrome.google.com/webstore/detail/revokecash/nmniboccheadcclilkfkonokbcoceced) o [Pocket Universe](https://www.pocketuniverse.app/) pueden ayudarte a protegerte de este tipo de estafas, ya que muestran advertencias cuando estás a punto de autorizar un contrato inteligente. Mantener tus autorizaciones al mínimo y [revocar autorizaciones](/learn/approvals/how-to-revoke-token-approvals) con regularidad también puede ayudarte a protegerte de este tipo de estafas, ya que limita el daño que puede hacer un estafador, sobre todo en el caso de los listados en marketplaces.
