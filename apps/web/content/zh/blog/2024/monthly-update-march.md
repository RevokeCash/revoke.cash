---
title: '月度更新：2024年3月'
description: 3月，我们与 ScamSniffer 合作，在 Revoke.cash 仪表盘中提供警报，这是我们为更深入地洞察单个代币授权的风险迈出的第一步。我们还完成了一些重要的改进和重构。
date: 2024-03-31
author: Rosco Kalis
---

# 月度更新：2024年3月

3月，我们为更深入地洞察单个代币授权的风险迈出了第一步。我们与 ScamSniffer 合作，利用他们的黑名单在 Revoke.cash 仪表盘中提供警报。我们还做了大量重构及类似的维护工作，以提升 Revoke.cash 的性能和稳定性。

## Revoke x ScamSniffer

我们一直在努力通过我们的安全工具帮助用户保障安全。为此，我们与 ScamSniffer 展开合作，利用他们的黑名单在 Revoke.cash 仪表盘中提供警报。当您的某个代币授权出现在 ScamSniffer 的黑名单上时，您会在 Revoke.cash 仪表盘中看到一条警告。这将有助于识别潜在的诈骗，保护您的资金安全。

::img{src="/assets/images/blog/2024/monthly-update-march/scamsniffer.jpg" alt="Revoke x ScamSniffer" width="2000" height="1000"}

这是我们为更深入地洞察单个代币授权的风险迈出的第一步。我们希望今后扩展这项功能，针对您的每一个代币授权提供更多相关的风险信息，让您在决定撤销哪些授权时能够做到心中有数。

## 修复、改进与重构

本月，我们做了大量重构及类似的维护工作。其中大部分工作都是为了提升 Revoke.cash 的性能和稳定性，例如更新到 Viem 和 Wagmi 的最新版本、添加更多 Multicall3 部署，以及改进我们的垃圾代币过滤器。我们还调整了链支持系统，以便今后更容易添加新网络。

## 新的漏洞攻击

3月，我们看到了两起重大的黑帽漏洞攻击和一次意义重大的白帽救援行动。DeFi 平台 Dolomite 的一个2019年的已弃用旧合约遭到攻击。尽管这个合约已经停用多年，但用户对它仍有活跃的授权，因此损失了近200万美元。去中心化交易所 Unizen 的用户也损失了超过200万美元。最后，DEX ParaSwap 在自己的合约中发现了一个漏洞，并成功代表用户救回了大部分面临风险的资金。

- [Unizen 黑客攻击](/exploits/unizen)
- [ParaSwap 白帽黑客行动](/exploits/paraswap)
- [Dolomite 黑客攻击](/exploits/dolomite)

## 新支持的网络

虽然我们已经支持80多个不同的区块链网络，但我们一直在寻求支持更多网络。3月，我们新增了对7个网络和2个测试网的支持，使支持的网络总数超过了90个。

新增主网：

- [Degen Chain](/token-approval-checker/degen-chain)
- [Merlin](/token-approval-checker/merlin)
- [Fraxtal](/token-approval-checker/fraxtal)
- [Beam](/token-approval-checker/beam)
- [inEVM](/token-approval-checker/inevm)
- [Immutable zkEVM](/token-approval-checker/immutable-zkevm)
- [zkLink Nova](/token-approval-checker/zklink-nova)

新增测试网：

- [Beam Testnet](/token-approval-checker/beam-testnet)
- [Redstone Holesky](/token-approval-checker/redstone-holesky)
