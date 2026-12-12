---
title: '月度更新：2024年1月'
description: 1月，我们的工作重点主要是吸引更多开源贡献者。我们在 GitHub 仓库中新增了许多“good first issue”标签，并且正在参加 30 Days of Web3 开源挑战赛。
date: 2024-01-31
author: Rosco Kalis
---

# 月度更新：2024年1月

1月，我们的工作重点主要是努力为我们的代码仓库吸引更多开源贡献者，这也是我们希望在2024年余下的时间里继续做的事情。我们在 GitHub 仓库中新增了许多“good first issue”标签，方便新贡献者找到合适的切入点，并且我们正在参加 30 Days of Web3 开源挑战赛。如果您想参与进来，请查看我们的 [GitHub 仓库](https://github.com/RevokeCash/revoke.cash)。

## 30 Days of Web3

1月，我们启动了 [30 Days of Web3](https://onchainsquad.com/onchainsquad.com/hackathons/30-days-of-web3/) 挑战赛。这项挑战赛旨在帮助开源项目获得更多贡献者，并帮助新的贡献者上手。我们正在参加这项挑战赛，很期待看看能取得怎样的成果。

我们已经收到了几个来自新贡献者的拉取请求，带来了一些很棒的新功能和改进。我们合并的第一个拉取请求，是为网络选择下拉菜单添加“搜索”功能（[#180](https://github.com/RevokeCash/revoke.cash/pull/180)）。当可选的网络很多时，这能让您更容易找到想要的网络。另一个已合并的拉取请求，是为旧授权添加标识（[#177](https://github.com/RevokeCash/revoke.cash/pull/177)）。此外还有一些[拉取请求正在进行中](https://github.com/RevokeCash/revoke.cash/pulls?q=is%3Apr+is%3Aopen+sort%3Aupdated-desc)。

30 Days of Web3 挑战赛会一直持续到2月，所以我们希望在接下来的一个月里再合并几个拉取请求。我们也希望在2024年余下的时间里继续为我们的代码仓库吸引新的贡献者，因此我们会努力支持新开发者完成他们的首次贡献。如果您想参与进来，请查看我们的 [GitHub 仓库](https://github.com/RevokeCash/revoke.cash)。

## Optimism RetroPGF 结果

11月，我们参加了 Optimism RetroPGF 资助计划。数百个项目提交了申请，100多位独立评审（即徽章持有者）审阅了这些申请并分配资助。我们最终在所有项目中排进了前50名，获得了近15万枚 OP 代币的资助。

::img{src="/assets/images/blog/2024/monthly-update-january/optimism-retropgf.jpg" alt="Optimism RetroPGF Grant" width="1600" height="900"}

对于像我们这样免费、开源的公共物品项目来说，Optimism RetroPGF 这样的计划是莫大的福音。我们非常感谢这份支持，这笔资助将帮助我们继续建设 Revoke.cash，同时让所有人都能继续免费使用它。

## 修复与改进

除了引导我们最新的贡献者之外，我们还对网站和后端服务做了一些改进。其中比较重要的一项更新是，我们把很大一部分被授权人标签和代币信息迁移到了新的云托管服务上，它能带来更好的缓存和性能。这应该会让我们的网站更快、更可靠。

## 新的漏洞攻击

1月，我们看到了一起重大的漏洞攻击，即 Socket 黑客攻击。所有对 [Socket](https://socket.tech) 跨链桥协议有活跃代币授权的用户都受到了这次漏洞攻击的影响。许多跨链桥都在底层使用了这个协议，其中包括 Bungee 和 Rainbow Wallet。我们为这次漏洞攻击创建了漏洞检查器，您可以通过下面的链接查看自己是否受到影响。

- [Socket 黑客攻击](/exploits/socket)

## 新支持的网络

虽然我们已经支持60多个不同的区块链网络，但我们一直在寻求支持更多网络。1月，我们新增了对5个网络的支持，使总数超过了70个。

新增主网：

- [ZKFair](/token-approval-checker/zkfair)
- [EOS EVM](/token-approval-checker/eos-evm)
- [Bitrock](/token-approval-checker/bitrock)
- [GoldX](/token-approval-checker/goldx)
- [Kroma](/token-approval-checker/kroma)

新增测试网：

- [Ethereum Holesky](/token-approval-checker/ethereum-holesky)
- [Optimism Sepolia](/token-approval-checker/optimism-sepolia)
- [Arbitrum Sepolia](/token-approval-checker/arbitrum-sepolia)
- [zkSync Sepolia](/token-approval-checker/zksync-sepolia)
- [Taiko Katla](/token-approval-checker/taiko-katla)
