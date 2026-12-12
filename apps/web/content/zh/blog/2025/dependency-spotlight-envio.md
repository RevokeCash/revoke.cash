---
title: 依赖聚焦：Envio
description: 我们是站在巨人的肩膀上构建 Revoke.cash 的。如果没有我们所依赖的服务和工具，就不可能打造出今天的服务。Envio 是市面上最快、最可靠的索引服务。
date: 2025-08-04
author: Rosco Kalis
---

# 依赖聚焦：Envio

我们是站在巨人的肩膀上构建 Revoke.cash 的。如果没有我们所依赖的服务和工具，就不可能打造出今天的服务。在这个系列的博客文章中，我们将重点介绍我们所依赖的一些服务和工具，以及它们如何帮助我们构建 Revoke.cash。

::img{src="/assets/images/blog/2025/dependency-spotlight-envio/cover.jpg" alt="Envio" width="1200" height="630"}

要构建像 Revoke.cash 这样的服务，我们需要处理大量数据，因为我们要查看用户的全部交易历史，才能确定其代币授权的当前状态。需要处理的数据很多，需要存储的数据也很多。我们使用了多项服务来帮助完成这项工作，Envio 就是其中最重要的服务之一。

## 什么是 Envio？

[Envio](https://envio.dev) 是面向 Ethereum 和其他70多个网络的最快、最可靠的开源索引服务。它提供两种不同的数据索引或查询方式：HyperIndex 和 HyperSync。当您想索引特定的合约时，HyperIndex 尤其有用；而当您想查看范围非常广泛的链上数据时，HyperSync 则更为适用。

由于我们需要处理的数据的特性，我们使用 HyperSync 来查询所需的数据。这让我们得以支持一些原本无法支持的网络，也让其他一些网络的性能比以前好了很多。

如果您想亲自体验 HyperSync，可以试试全新的 [HyperSync Builder](https://builder.hypersync.xyz)。
