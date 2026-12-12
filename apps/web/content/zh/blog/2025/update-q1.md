---
title: 季度更新：2025年第一季度
description: 我们针对智能钱包用户做出了一些重大改进。现在支持使用智能钱包批量撤销授权，一次撤销多个授权变得前所未有地简单。
date: 2025-03-31
author: Rosco Kalis
---

# 季度更新：2025年第一季度

2025年第一季度，我们针对智能钱包用户做出了一些重大改进。现在支持使用智能钱包批量撤销授权，一次撤销多个授权变得前所未有地简单，同时还能节省汽油费。

我们还为 Abstract Global Wallet 用户新增了功能，帮助他们在需要时撤销会话密钥；我们扩充了风险指标，并与 Fairside 完成了一项令人兴奋的全新集成。Fairside 是唯一一家针对网络钓鱼和社交工程攻击导致的资金损失提供保护的加密保险提供商。

## 智能钱包支持

去年10月，我们上线了*批量*撤销授权的功能。这是许多用户一直期待的功能，我们很高兴终于将它交付。由于技术限制，这些*批量*撤销仍然需要通过多笔排队的交易来完成。但当用户使用 [Ambire](https://ambire.com/)、[Abstract Global Wallet](https://www.abs.xyz/) 或 [Safe](https://safe.global/) 等智能钱包时，从技术上讲可以把所有这些撤销打包到一笔交易中。

我们最初实现的批量撤销并不兼容这一功能，但我们很高兴地告诉大家，现在已经支持使用智能钱包批量撤销授权。因此，如果您使用的是上述智能钱包之一，现在就可以把所有撤销打包到一笔交易中，并节省汽油费。

## Abstract 会话标签页

Abstract 于1月上线了主网，伴随该网络一同推出的一大功能就是 Abstract Global Wallet。这款钱包拥有多项账户抽象功能，其中之一就是“会话”（Sessions）的概念。这些会话允许您授予其他钱包代表您签署交易的权限。从这一点来看，它们与代币授权类似，但范围要广泛得多。

::img{src="/assets/images/blog/2025/update-q1/abstract-sessions.jpg" alt="Abstract Sessions" width="1270" height="560"}

Abstract 主网上线后不久，就有少数恶意行为者滥用这些会话窃取用户的资金。这表明用户需要一种撤销这些会话的方法，因此我们在网站上新增了一个标签页来实现这一点。

## Fairside 保障集成

Fairside 是唯一一家针对网络钓鱼和社交工程攻击导致的资金损失提供保护的加密保障提供商，而这正是如今用户损失资金最常见的方式。只需支付少量年费，Fairside 就能为钱包因网络钓鱼、恶意软件和其他形式的社交工程攻击而遭受的损失提供保障。

::img{src="/assets/images/blog/2025/update-q1/fairside-integration.jpg" alt="Fairside Coverage Integration" width="1200" height="600"}

我们一直在与 Fairside 就这项集成紧密合作，很高兴终于能将它带给大家。新的**覆盖范围**标签页现在会显示您每个钱包的保障状态，并提供前往 Fairside 的直达链接，您可以在那里购买或管理您的保障。

## 改进的风险指标

我们还改进了最初于2024年上线的风险引擎。我们新增了更多风险指标，用于检测潜在的诈骗和其他恶意代币授权。我们还修复了之前添加的一些风险指标，使它们的表现更加一致、可靠。

## 修复、改进与重构

出于安全和性能方面的考虑，让我们的主要依赖保持在最新的大版本非常重要。本季度我们完成了到 **Next.js v15** 的大版本升级，这是 Next.js 最新的稳定版本。借此机会，我们也将 **Viem**、**Wagmi** 和 **React** 等其他依赖升级到了最新版本。

## 新的漏洞攻击

遗憾的是，今年一开始就出现了几起新的智能合约漏洞攻击，我们已将它们添加到我们的[漏洞板块](/exploits)。幸运的是，与过去几年见过的一些漏洞攻击相比，这几起的规模相对较小。如果您过去曾与这些遭到攻击的平台有过交互，我们建议您使用我们的漏洞检查器检查您的授权。

- [Orange Finance 黑客攻击](/exploits/orange)
- [Moby Trade 黑客攻击](/exploits/moby-trade)

## 新支持的网络

我们在不断增长的100多个受支持网络的列表中又添加了许多网络。

- [Abstract](/token-approval-checker/abstract)
- [Ink](/token-approval-checker/ink)
- [Sonic](/token-approval-checker/sonic)
- [HyperEVM](/token-approval-checker/hyperevm)
- [Unichain](/token-approval-checker/unichain)
- [Berachain](/token-approval-checker/berachain)
- [Story](/token-approval-checker/story)
- [Soneium](/token-approval-checker/soneium)
- [Gravity Alpha](/token-approval-checker/gravity-alpha)
- [Telos EVM](/token-approval-checker/telos-evm)
- [Flow EVM](/token-approval-checker/flow-evm)
- [Superposition](/token-approval-checker/superposition)
- [Ronin](/token-approval-checker/ronin)
- [Shido](/token-approval-checker/shido)
- [Neo X](/token-approval-checker/neo-x)
- [Ethernity](/token-approval-checker/ethernity)
- [Monad Testnet](/token-approval-checker/monad-testnet)
- [Creator Chain Testnet](/token-approval-checker/creator-chain-testnet)
