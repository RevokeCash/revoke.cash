---
title: 季度更新：2026年第三季度
description: 2026年第三季度，我们推出了 Revoke Premium 和 Ultimate。发布之后，我们新增了授权转账检测，将 NFT 纳入您的存在风险金额，将自动撤销扩展到更多网络，并向所有人开放了冷存储 SBT。
date: 2026-09-30
author: Rosco Kalis
---

# 季度更新：2026年第三季度

2026年第三季度，我们推出了 Revoke Premium 和 Ultimate。发布之后，我们新增了授权转账检测，将 NFT 纳入您的存在风险金额，将自动撤销扩展到更多网络，并向所有人开放了冷存储 SBT。

## Revoke Premium 和 Ultimate 已上线

7月16日，我们推出了 **Revoke Premium** 和 **Revoke Ultimate**，这是 Revoke.cash 自2019年首次上线以来最重大的一次功能扩展。您在发布之前免费使用的所有功能，现在依然免费。

Revoke Premium 为您提供最多可涵盖10个钱包的多链仪表盘。您可以在一个地方查看和管理您在所有受支持网络上的代币授权、授权历史和漏洞风险敞口，并且可以随意进行批量撤销，无需支付批量撤销费用。

Revoke Ultimate 包含 Premium 的全部功能，并新增了**自动撤销**。您只需设置一次规则，Revoke.cash 就会全天候代您自动撤销给已遭漏洞攻击或有风险的合约的授权，并清理陈旧的授权。

如需了解全部细节，请阅读[完整公告](/blog/2026/introducing-revoke-premium-and-ultimate)；如果您想确切了解自动撤销的工作原理，请阅读[技术深度解析](/blog/2026/how-auto-revoking-works-under-the-hood)。

## 自动撤销的改进

发布之后，我们一直在持续改进自动撤销。

- 自动撤销现在支持14个网络，而发布时为10个。
- 除了 MetaMask，自动撤销现在还支持 WalletChan。
- 当有许多授权需要同时撤销时，自动撤销现在会根据存在风险金额和被授权人的风险，优先处理最重要的授权。
- 您现在可以筛选自动撤销的活动记录，更容易找到某一笔特定的撤销。

您可以在[自动撤销的工作原理](/premium/automated-revoking)页面找到受支持钱包和网络的完整列表。

## 授权转账检测

授权允许合约转移您的代币。借助**授权转账检测**，Premium 和 Ultimate 订阅用户可以看到合约使用其授权转移代币的每一笔转账，以及具体是哪个合约执行了转账。

::img{src="/assets/images/blog/2026/update-q3/approved-transfers.jpg" alt="Approved Transfer Detection" width="2400" height="1260"}

在遭遇黑客攻击或诈骗之后，当您想知道代币是如何离开钱包的时候，这项功能尤其有用。授权转账会显示在您的授权历史中，并且在大多数受支持的网络上可用。

## NFT 纳入存在风险金额

在此之前，授权仪表盘上的*存在风险金额*只计算代币。本季度我们加入了 NFT。现在，仪表盘会显示您在每个已授权的合集中持有多少个 NFT，并使用 CoinGecko 的地板价将它们计入您的存在风险金额。这项功能适用于 CoinGecko 提供 NFT 数据的15个网络，并且对所有人免费开放。

## 冷存储 SBT 现已向所有人开放

去年我们与 Pudgy Penguins 一起推出[冷存储 SBT](/blog/2025/pudgy-penguins-revoke-cold-storage-sbt) 时，您需要持有 Pudgy Penguin 或 Lil Pudgy 才能领取。9月，我们将它向所有人开放。

只要您的钱包在 Ethereum 上没有任何有效的代币授权，并且在 Ethereum 上至少发送过一笔交易或持有 ETH 余额，就符合领取资格。请前往[领取页面](/cold-storage-sbt)检查您的钱包、通过测验并铸造您的 SBT。

## 全方位的改进

除了这些较大的功能之外，我们还在网站各处上线了一系列较小的更新和修复。

- Revoke.cash 现在会在您撤销时自动将钱包切换到正确的网络，因此不再需要单独的“切换网络”步骤
- 通过逐笔发送排队的撤销，让批量撤销更加可靠，并修复了 MetaMask + Ledger、TokenPocket 和几款移动端钱包的批量撤销问题
- 改进了垃圾代币检测，因此出现在您授权中的虚假代币更少了
- 搜索栏新增了对 Wei Name Service（.wei）和 Gwei Name Service（.gwei）名称的支持
- 将 Glyph 添加到了受支持钱包的列表中
- 新增了一条关于非标准 NFT 授权的常见问题，由 [kocaemre](https://github.com/kocaemre) 贡献
- 各种较小的界面修复和依赖升级

## 新的漏洞攻击

本季度发生了几起新的漏洞攻击。我们已将每一起都添加到我们的[漏洞板块](/exploits)，并提供了用于检查与受影响平台相关的授权的工具。

- [BarnBridge 治理攻击](/exploits/barnbridge)
- [Lien Finance 黑客攻击](/exploits/lien-finance)
- [Magic Eden / Limit Break 黑客攻击](/exploits/magic-eden)

这三起漏洞攻击针对的都是旧授权。BarnBridge 已于2023年关停，Lien Finance 已被放弃多年，Magic Eden 则在2024年停止使用 Limit Break 的 Payment Processor。在每一起事件中，用户多年前授予的授权都仍然有效，攻击者正是利用它们盗走了资金。

其中规模最大的是 Magic Eden / Limit Break 黑客攻击。攻击者利用 Payment Processor 中的一个缺陷，从所有仍对其保留授权的用户那里夺走 NFT，并盗走 WETH 等已授权的代币。在攻击发生之前撤销了这些授权的钱包保住了自己的资产：共有1600多个钱包，持有价值约390万美元的 NFT 和代币，其中包括70个 Bored Ape 和220枚 WETH。

::img{src="/assets/images/blog/2026/update-q3/magic-eden-hack.jpg" alt="Magic Eden Hack: $3.9M Saved by Revoking" width="2400" height="1350"}

我们还审查并核实了数据库中的每一起漏洞攻击，并补充了几起此前遗漏的较早的漏洞攻击：[Liquid Crypto](/exploits/liquid-crypto)、[Rico](/exploits/rico)、[WINR](/exploits/winr) 以及一起[更早的 BasketDAO 漏洞攻击](/exploits/basketdao-2021)。现在，每个漏洞页面还提供了更详细的说明，介绍事件经过以及您应该怎么做。

如果您曾与其中任何一个项目有过交互，我们建议您检查一下自己的授权。

## 网络变动

本季度我们新增了几个网络。

- [Arc](/token-approval-checker/arc)
- [Data Network](/token-approval-checker/data-network)
- [Doma](/token-approval-checker/doma)
- [Mythos](/token-approval-checker/mythos)
- [Animechain](/token-approval-checker/animechain)

我们还移除了对30个网络以及若干测试网的支持。其中一些网络已经关停或宣布即将关停，一些不再拥有可用的基础设施或可靠的数据源，另一些则在 Revoke.cash 上的使用量非常少。要妥善支持一个网络，就意味着要索引其完整的授权历史并保持其数据源正常运行，我们宁愿把较少的网络支持好，也不愿把很多网络支持得很差。

被移除的网络有 BitTorrent Chain、Bitgert、CoinEx Smart Chain、Cronos、Darwinia、Degen Chain、Dogechain、EDU Chain、Elastos、Exosama、Gravity Alpha、Harmony、HashKey Chain、Lisk、Moonbeam、Moonriver、Nahmii、Neo X、Neon EVM、OctaSpace、Oasis Emerald、Oasis Sapphire、RARI Chain、Shimmer EVM、Story、Superposition、Syscoin、Velas、ZERO 和 Zircuit。

Revoke.cash 仍然支持80多个网络，只要新网络拥有真实的活跃度和可靠的数据源，我们就会继续添加。
