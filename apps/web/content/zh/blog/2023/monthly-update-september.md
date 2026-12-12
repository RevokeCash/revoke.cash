---
title: '月度更新：2023年9月'
description: 9月，我们发布了几项相当重要的功能。其中最重要的是新增了价格信息，让用户能够了解其授权实际存在风险的金额。我们还更新了代码库，改用 Wagmi v1 和 Viem。
date: 2023-09-30
author: Rosco Kalis
---

# 月度更新：2023年9月

9月，我们发布了几项相当重要的功能。其中最重要的是新增了价格信息，让用户能够了解其授权实际存在风险的金额。我们还把代码库迁移到了 Wagmi v1 和 Viem，这将使添加新功能变得更容易，同时应该也会带来一些性能提升。请继续阅读，了解我们在9月都做了些什么。

## 价格信息与钱包健康状况

本月最重要的新发布，是新增了价格信息和钱包健康状况信息。这些信息显示在授权仪表盘上，让用户能够了解其授权实际存在风险的金额。这是帮助用户了解授权风险并做出更好决策的重要一步。

::img{src="/assets/images/blog/2023/monthly-update-september/wallet-health.jpg" alt="Pricing Information & Wallet Health" width="2450" height="1200"}

如果您是活跃的加密货币用户，拥有十几个甚至更多的代币授权并不罕见，而要弄清哪些授权需要撤销可能并不容易。在未来几个月里，我们希望专注于让您更深入地了解自己授权的风险，帮助您做出更好的决策。价格信息和钱包健康状况就是朝这个方向迈出的第一步。

## 重构并迁移到 Viem

Revoke.cash 使用 [Wagmi](https://wagmi.sh/) 已经有相当长的时间了，它让我们能够轻松地与所有支持的网络通信。而 Wagmi 背后的团队最近发布了 [Viem](https://viem.sh/) 库，让基于 Wagmi 构建应用变得更加容易。我们先观望了一阵，确认 Viem 足够稳定，然后决定在本月把代码库迁移到 Viem 和最新版本的 Wagmi。

把整个代码库迁移到 Viem 和最新版本的 Wagmi 是一项大工程，但这会让我们今后更容易添加新功能，同时应该也会带来性能提升。在迁移到 Viem 的过程中，我们还重构了代码的许多其他部分，目的同样是提升性能和改善开发体验。

## 新型诈骗：网络伪装

本月，我们发现了一种新型诈骗，它试图通过“伪装”钱包中所选的网络来盗取用户资金。诈骗者会针对已有的网络发送“添加网络”请求，但使用不同的名称。

::img{src="/assets/images/blog/2023/monthly-update-september/add-scam-network.jpg" alt="Add a Scam Network" width="2744" height="1544"}

接着，他们会向钱包发送一笔针对这个新网络的交易请求，让用户以为自己发送的只是一笔无关紧要的交易，而实际上，用户可能正在把自己全部的 ETH 或 BNB 余额转给诈骗者。

::img{src="/assets/images/blog/2023/monthly-update-september/scam-transaction.jpg" alt="Scam Transaction" width="2744" height="1544"}

这种诈骗值得警惕，但只要在发送交易之前始终检查钱包中的网络名称，就可以避免。钱包也可以帮助防范这种诈骗：当有人以不同的名称添加一个已有的网络时，显示恰当的警告。

## 新支持的网络

虽然我们已经支持近50个不同的区块链网络，但我们一直在寻求支持更多网络。9月，我们新增了对12个网络的支持，使总数超过了60个。

新增主网：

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

新增测试网：

- [Scroll Sepolia](/token-approval-checker/scroll-sepolia)

遗憾的是，由于缺乏可靠的基础设施，本月我们也不得不取消对 SmartBCH 和 Godwoken 这两个网络的支持。
