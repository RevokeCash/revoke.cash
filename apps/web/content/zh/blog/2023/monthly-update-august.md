---
title: '月度更新：2023年8月'
description: 8月，我们新增了对 Permit2 授权的支持，这是一种让所有 ERC20 代币都能使用无需汽油费的 Permit 签名的全新方式。我们还扩充了学习资源板块，新增的文章讲解了无需汽油费的 Permit 签名如何运作，以及 Permit2 在其中扮演的角色。
date: 2023-08-31
author: Rosco Kalis
---

# 月度更新：2023年8月

8月，我们新增了对 Permit2 授权的支持，这是 Uniswap 开发的一种让所有 ERC20 代币都能使用无需汽油费的 Permit 签名的全新方式。我们还扩充了学习资源板块，新增的文章讲解了无需汽油费的 Permit 签名如何运作，以及 Permit2 在其中扮演的角色。此外，我们还做了一些整体性的修复和改进。请继续阅读，了解我们在8月都做了些什么。

## 支持 Permit2 授权

Permit2 是 Uniswap 在2022年底开发的一套系统，旨在让所有 ERC20 代币都能使用无需汽油费的 Permit 签名，同时为代币授权带来其他一些改进，例如会过期的授权。然而，Permit2 也带来了一些额外的风险因素，使您在与诈骗网站交互时暴露的风险面变得更大。大多数基于授权的诈骗一次只能盗走一种代币，而所有通过 Permit2 授权的代币却可能被一次性全部盗走。

::img{src="/assets/images/learn/approvals/what-is-permit2/permit2-approvals.png" alt="Permit2 Approval Management" width="1751" height="986"}

正因为存在这种额外的风险，能够妥善撤销这些基于 Permit2 的授权就显得十分重要，尤其是在这类诈骗日益增多的情况下。我们的朋友 [ScamSniffer](https://www.scamsniffer.io/) 在几个月前就迅速推出了一款用于撤销这些 Permit2 授权的工具，而我们很高兴地宣布，Revoke.cash 现在也新增了对 Permit2 授权的支持，您可以将它们与常规授权放在一起管理。

## 新的学习文章

既然我们新增了对 Permit2 授权的支持，围绕 Permit2 这类系统的好处和风险开展教育也同样重要。因此，本月我们发布了两篇新的学习文章。[第一篇文章](/learn/approvals/what-are-eip2612-permit-signatures)讲解了*常规的*无需汽油费的 Permit 签名如何运作。[第二篇文章](/learn/approvals/what-is-permit2)则在第一篇文章的基础上，讲解了 Permit2 在其中扮演的角色，以及它带来的好处和风险。

## 修复与改进

除了这些较大的改动之外，我们也一直在做一些较小的更新，以改善 Revoke.cash 的整体使用体验并保持网站正常运行。本月，我们改进了常见问题页面，修复了某些浏览器钱包的一些问题，并在打击垃圾代币方面做了一些额外的工作。我们还着重提升了网站性能评分，并缩减了图片大小以加快加载速度。

## Gitcoin Grants 18

对于在 Ethereum 生态系统中构建公共物品的许多项目来说，8月是一个重要的月份。今年 Gitcoin Grants 一直处于过渡期，而5月的上一轮又遇上了非常高的汽油费，导致许多项目收到的捐赠少于往常。Revoke.cash 仍然得到了社区的大力支持，但我们也收到许多用户的反馈，说如果交易手续费更低一些，他们本来是愿意捐赠的。

::img{src="/assets/images/blog/2023/monthly-update-august/gitcoin-grants-18.jpg" alt="Revoke.cash on Gitcoin Grants 18" width="1333" height="750"}

这一轮 Gitcoin 使用 Optimism 在 L2 上接受捐赠，提供了更低的交易手续费。这让包括 Revoke.cash 在内的许多项目收到的捐赠大幅增加。Gitcoin Grants 18 结束时，共有超过1.5万人向我们捐赠了超过3万美元，这是我们迄今为止最成功的一轮 Gitcoin Grants，远超以往。我们非常感谢我们出色的社区一直以来给予的支持，也很期待为大家把 Revoke.cash 做得更好。

## 新支持的网络

虽然我们已经支持40多个不同的区块链网络，但我们一直在寻求支持更多网络。8月，我们新增了对3个网络的支持。

- [Mantle](/token-approval-checker/mantle)
- [Zora](/token-approval-checker/zora)
- [Horizen EON](/token-approval-checker/horizen-eon)
