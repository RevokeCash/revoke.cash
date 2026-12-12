---
title: How to Revoke Token Approvals and Permissions
sidebarTitle: How to Revoke Token Approvals
description: Revoking token approvals is essential to maintaining proper wallet hygiene. Learn how to revoke token approvals using Revoke.cash and other tools.
date: 2023-05-25
updatedAt: 2026-12-12
translator: <Your Name Here (or remove)>
---

# How to Revoke Token Approvals and Permissions

In [What Are Token Approvals?](/learn/approvals/what-are-token-approvals), we learned that token approvals are a way for smart contracts to interact with your tokens. While this is a useful feature, it can also be dangerous. This is why it's important to revoke token approvals when you no longer need them, or when you suspect you signed a malicious approval on a phishing website.

## The Importance of Revoking Token Approvals

If you're a big (or small) crypto user, you can usually amass quite a big list of token approvals. And if you don't revoke them, the approvals stay active indefinitely. It has happened multiple times in the past that established projects get hacked, and if you haven't revoked your approvals, you may be vulnerable even years after you last interacted with the project.

At the same time, the world of crypto is rife with scams and phishing, and it's easy to accidentally sign a malicious approval on a phishing website. Often when this happens, the scammer will drain your tokens shortly after you sign the approval, but if you revoke it in time, you can prevent this from happening. Even if you're not in time to stop the scammer, you should still revoke the approval, as it could be used again in the future.

## Revoke Token Approvals Using Revoke.cash

Revoke.cash is the biggest and most popular tool for revoking token approvals. It works with all major wallets and supports :network-count+ different EVM networks through the [Token Approval Checker](/token-approval-checker).

To revoke token approvals, you can enter your wallet address (or ENS name / other alias) in the search bar or connect your wallet, as can be seen at (1) in the image below. From there you can select the network for which you want to revoke approvals (2).

After the loading is finished, you will see a list of all the token approvals you have on that network. You can sort this list (3), apply filters (4) or search by the approved spender address (5). If you suspect that you signed a malicious approval, it is recommended to sort by "Newest to Oldest" so that you see the most recently signed approvals first. You can also check whether your wallet was affected by any known protocol hacks in the [Exploit Checker](/exploits).

After applying these options, you can find the approval you want to revoke and click the _Revoke_ button (7). Alternatively, it's also possible to update the approval to a different amount by clicking the pencil icon next to the approved amount (6). This can be useful if you want to reduce your risk, but still need the approval in the future.

::img{src="/assets/images/learn/approvals/how-to-revoke-token-approvals/revoke-cash.png" alt="Revoke.cash" width="2560" height="1414"}

If you prefer learning through video content, our friend [WiiMee](https://twitter.com/Wii_Mee) has created an excellent video tutorial on how to use Revoke.cash. If you want to read more from other sources, [Bankless Academy](https://app.banklessacademy.com/lessons/managing-token-allowances) has also written a great article on the topic.

::youtube-video{title="How To Revoke Token Approvals on Revoke.cash by WiiMee" id="XfojTY30d8M"}

### Batch Revoking Multiple Approvals at Once

If you have accumulated dozens of old approvals, you do not have to revoke them one by one. On Revoke.cash, you can select multiple approvals using the checkboxes and revoke them together in a batch. On supported smart wallets and [EIP-7702](/learn/wallets/what-is-eip7702)-upgraded wallets, batch revokes execute in a single onchain transaction.

Revoking individual approvals one by one is always free (you only pay standard network gas fees). Batch revoking carries a small fee for free users, or is included with no fee alongside a unified multichain dashboard on [Revoke Premium](/premium).

### Automated Revoking with Revoke Ultimate

If you want to keep your approvals clean without remembering to check them manually, [Automated Revoking](/premium/automated-revoking) on Revoke Ultimate monitors your wallet around the clock and automatically revokes stale or risky approvals on your behalf. It uses scoped ERC-7715 permissions so Revoke.cash never holds your keys or gains access to move your funds.

### Revoking Permit2 Approvals and EIP-7702 Delegations

Modern DeFi protocols use more than standard ERC-20 `approve()` calls:

- **Permit2 approvals:** Protocols like Uniswap use [Permit2](/learn/approvals/what-is-permit2) to manage allowances through offchain signatures. Revoke.cash displays your active Permit2 approvals alongside regular ERC-20 and NFT (`setApprovalForAll`) approvals so you can revoke both the underlying token approval and individual Permit2 spender permissions.
- **Gasless Permit signatures:** If you want to understand how offchain [EIP-2612 Permit signatures](/learn/approvals/what-are-eip2612-permit-signatures) create allowances without an initial transaction, check our Permit guide.
- **EIP-7702 delegations:** You can inspect any smart contract delegations attached to your wallet address in the **Delegations** tab on Revoke.cash (and revoke EIP-7702 delegations directly inside your wallet settings, or revoke Delegate.xyz and Warm.xyz delegations from the same tab).

## Revoke Token Approvals Using Etherscan

Another popular tool for revoking token approvals is Etherscan and other explorers like Polygonscan. While not as user-friendly as Revoke.cash, they are still a good option if you're already familiar with the block explorer and don't want to use another tool.

To revoke token approvals on Etherscan you have to navigate to the _Token Approvals_ page, which can be accessed through the _More_ menu in the top navigation bar. On that page you can enter your wallet address, as can be seen at (1) in the image below. You can then select the token type (ERC20, ERC721, ERC1155) that you want to check approvals for (2).

After loading you will see a list of all token approvals for your selected token type. Make sure to flip the switch for _Show all approvals_ (3) to make sure you see all your approvals. Finally you can find the approval you want to revoke and click the _Revoke_ button (4).

If you want to revoke token approvals on other chains like BNB Chain or Polygon, you can use the same process, but you have to navigate to the respective block explorer for that chain, like BscScan or Polygonscan.

::img{src="/assets/images/learn/approvals/how-to-revoke-token-approvals/etherscan.png" alt="Etherscan" width="2560" height="1414"}

Again our friend [WiiMee](https://twitter.com/Wii_Mee) has created a video tutorial on how to use Etherscan to revoke token approvals if you prefer learning by video.

::youtube-video{title="How To Revoke Token Approvals on Etherscan by WiiMee" id="RJ2ufhFnK1U"}

## Frequently Asked Questions

::::faq

:::faq-item{question="How much does it cost to revoke a token approval?"}
Inspecting your approvals and revoking them one by one is completely free on Revoke.cash. You only pay the standard network gas fee in the blockchain's native token (such as ETH on Ethereum or POL on Polygon). Batch revoking multiple approvals at once carries a small fee for free users, or is included with no fee on Revoke Premium.
:::

:::faq-item{question="Why does my wallet say 'Approve' when I revoke a token approval?"}
On EVM blockchains, revoking an ERC-20 token approval works by calling the same `approve` function with an amount of `0` (or calling `setApprovalForAll` with `false` for NFTs). Because it uses the same smart contract function, wallets often label the transaction as an approval with a spending limit of `0`.
:::

:::faq-item{question="Does disconnecting my wallet from a website revoke my token approvals?"}
No. Disconnecting your wallet only stops a website from viewing your address or requesting new signatures. Any token or NFT approvals you previously granted remain active onchain until you explicitly revoke them.
:::

:::faq-item{question="Can I still use a protocol after I revoke its token approval?"}
Yes. Revoking an approval only removes the smart contract's permission to spend your tokens. It does not affect your token balances, staked positions, or liquidity pools. If you want to swap or trade on that protocol again later, your wallet will simply ask you to approve the token again.
:::

:::faq-item{question="Does revoking token approvals protect me if my seed phrase was compromised?"}
No. Revoking approvals stops smart contracts from moving your tokens, but it cannot stop someone who has your seed phrase or private key. If your seed phrase was exposed, you must abandon the wallet and move any remaining funds to a new wallet. Read our guide on [Seed Phrase Compromise](/learn/security/seed-phrase-compromise) to learn what to do.
:::

::::
