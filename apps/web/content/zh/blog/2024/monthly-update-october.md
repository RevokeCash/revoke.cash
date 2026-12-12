---
title: '月度更新：2024年10月'
description: 我们曾承诺在10月带来一次重大更新，现在很高兴地告诉大家，我们兑现了这个承诺。批量撤销是许多用户一直以来的要求，现在它终于来了。
date: 2024-10-31
author: Rosco Kalis
---

# 月度更新：2024年10月

我们曾承诺在10月带来一次重大更新，现在很高兴地告诉大家，我们兑现了这个承诺。批量撤销是许多用户一直以来的要求。虽然从技术上讲，无法把多个撤销操作合并到一笔交易中，但我们已经让一次撤销多个授权变得尽可能简单。

## 批量撤销

如果您是重度加密货币用户，您的加密钱包里可能会积累下几十个授权。我们明白逐个撤销可能很繁琐，用户也一直希望能有办法一次撤销多个授权。我们的回答始终是，无法把多个撤销操作打包到一笔交易中，这一点至今没有改变。

::img{src="/assets/images/blog/2024/monthly-update-october/batch-revoke.png" alt="Batch Revoke" width="2000" height="1000"}

但这并不意味着我们无法让这个过程变得更轻松。我们新增了一项功能，让您可以选中所有想要撤销的授权，然后将它们加入队列等待撤销。只要点击一下“撤销”按钮，我们就会把这些交易一次性发送到您的钱包。之后您仍然需要在钱包中确认这些交易，但整个过程会快得多，也轻松得多。

## Ledger Live 集成

在 Revoke.cash，我们始终建议使用硬件钱包来获得最佳的安全性。虽然最冷的金库钱包本来就不应该有任何代币授权，但为您的日常账户也配上硬件钱包仍然是个好主意。所以，现在管理 Ledger 硬件钱包上的代币授权时，您可以直接在 Ledger Live 中使用 Revoke.cash。

::img{src="/assets/images/blog/2024/monthly-update-october/ledger-live.png" alt="Ledger Live" width="3448" height="2156"}

在将 Revoke.cash 集成到 Ledger Live 的过程中，Ledger 团队给了我们很大的帮助，所以看到我们的应用可以直接在 Ledger Live 应用中使用，我们感到非常兴奋。

## 改进的 Permit2 支持

您可能知道，[Permit2](/learn/approvals/what-is-permit2) 是一种使用链下签名来授予代币授权的方式。最初的 Permit2 合约由 Uniswap 开发，我们早已支持它们。但我们注意到，其他几个项目也开发了自己的 Permit2 兼容合约，现在我们同样支持这些合约。

## 新的漏洞攻击

本月又发生了一起重大的漏洞攻击，Radiant Capital 的用户被盗超过5000万美元。这次漏洞攻击格外残酷，因为即使在事发数周之后，我们仍然看到许多用户损失惨重。所以，如果您曾经使用过他们的产品，请务必撤销您的代币授权，以保障安全。

- [Radiant Capital 黑客攻击](/exploits/radiant)

## 新支持的网络

本月有许多备受瞩目的新网络上线，我们也及时把它们加入了我们支持的网络名单。这份名单已经超过100个网络，而且还在不断变长。

新增主网：

- [ApeChain](/token-approval-checker/apechain)
- [World Chain](/token-approval-checker/world-chain)
- [Chiliz](/token-approval-checker/chiliz)
- [Morph](/token-approval-checker/morph)
- [Zircuit](/token-approval-checker/zircuit)
