---
title: What Are Token Approvals?
description: Token approvals are used to give permission to a smart contract to spend your tokens on your behalf. Learn more about token approvals.
date: 2023-05-25
updatedAt: 2026-12-12
translator: <Your Name Here (or remove)>
---

# What Are Token Approvals?

Token approvals are used to give permission to a smart contract to spend your tokens on your behalf. This is a common pattern used by decentralized exchanges, lending protocols, and other decentralized applications. For example, if you want to trade your tokens on a decentralized exchange, you will need to give the exchange permission to swap those tokens on your behalf.

Token approvals are also used with NFTs. For example, if you want to sell your NFT on a marketplace, you will need to give the marketplace permission to transfer your NFT on your behalf. Or if you want to use your NFT as collateral for a loan, you will need to give the lending protocol permission to transfer your NFT on your behalf.

## How Do Token Approvals Work?

In most smart contracts of standard [fungible tokens](/learn/basics/what-are-tokens) and [NFTs](/learn/basics/what-are-nfts), there is a _mapping_ that keeps track of all the approvals that a user has granted, who they have granted it to, and how much / which assets they have granted the approval for. Whenever you grant or revoke one of these approvals, this mapping is updated.

When a contract tries to spend your tokens on your behalf, the token's smart contract then checks this mapping to see if the spender has permission to spend the tokens. If it does, the tokens are spent. If it does not, the transaction fails.

### Fungible Token Approvals

For fungible tokens, smart contracts contain an `approve()` function to grant approval to another address to spend your tokens on your behalf. This function takes two parameters: the address of the spender and the amount of tokens. Revoking an approval is done by calling `approve()` again with the same parameters, but with the amount set to 0.

For example, if you want to grant approval to a decentralized exchange to spend 1000 USDC on your behalf, you would call `approve()` like this:

::img{src="/assets/images/learn/approvals/what-are-token-approvals/erc20-approve.png" alt="Approve USDC" width="1152" height="714"}

### NFT Approvals

For NFTs, there are two different types of approvals: limited, and unlimited. Limited approvals are used to give permission to a smart contract to transfer a specific NFT (with a specific ID). Unlimited approvals are used to give permission to a smart contract to transfer any NFT within a collection. Limited approvals can only be granted to one address at a time, and because of that, most NFT marketplaces use unlimited approvals.

#### Limited NFT Approvals

For limited approvals, NFT contracts contain an `approve()` function to grant approval to another address to transfer a specific NFT on your behalf. This function takes two parameters: the address of the spender and the ID of the NFT. Revoking this approval is done by calling `approve()` again with the same parameters, but with the spender set to `0x000...`. This kind of approval is also automatically revoked on transfer.

For example, if you want to grant approval to OpenSea to transfer your Pudgy Penguin with ID 4420 on your behalf, you would call `approve()` like this:

::img{src="/assets/images/learn/approvals/what-are-token-approvals/erc721-approve.png" alt="Approve Pudgy Penguins 4420" width="1146" height="508"}

#### Unlimited NFT Approvals

For unlimited approvals, NFT contracts contain a `setApprovalForAll()` function to grant approval to another address to transfer any NFT within a collection on your behalf. This function takes two parameters: the address of the spender and a true/false value. Approving is done by calling `setApprovalForAll()` with a `true` parameter, while revoking is done using a `false` parameter.

For example, if you want to grant approval to OpenSea to transfer any NFT within your collection on your behalf, you would call `setApprovalForAll()` like this:

::img{src="/assets/images/learn/approvals/what-are-token-approvals/erc721-setApprovalForAll.png" alt="Approve All Pudgy Penguins" width="1150" height="498"}

### Semi-Fungible Token Approvals

Semi-fungible tokens are a special type of NFT that can be used to represent multiple copies of the same asset. As you can imagine, these tokens have a lot in common with NFTs, so their approval system also looks a lot alike. The biggest difference is that semi-fungible tokens have a `setApprovalForAll()` function, but no `approve()` function.

## Risks of Token Approvals

Token approvals are a core part of the smart contract ecosystem. Without them, a lot of DeFi applications would not be possible. But there are also risks to token approvals. If you give a smart contract permission to spend your tokens, it can spend them at any time. So if the smart contract is hacked or malicious, your tokens can be stolen.

### Smart Contract Exploits

One of the risks of token approvals is that the smart contract you are granting approval to can be hacked. Even established projects can become the victim of a hack, as we saw with the [SushiSwap Exploit](/exploits/sushiswap) in April 2023. In these cases, hackers may be able to steal tokens from your wallet if you've given any approvals to the hacked smart contract.

To help combat this, we created our [exploit checker](/exploits), which contains a list of known smart contract exploits. You can use this tool to check if you have any active approvals to exploited smart contracts.

### Scams and Phishing Attacks

Besides legitimate projects getting hacked, there are also a lot of scams and phishing attacks in the crypto space. These scams often use approvals to steal your money. Some common phishing scams that use approvals are:

1. **Direct Approval to a Scammer**: A scammer tricks you into approving a smart contract that they control, allowing them to take the money directly from your wallet.
2. **NFT Marketplace Listings**: A scammer will trick you into signing a signature that lists your assets for sale on an NFT marketplace for 0 ETH, allowing them to "buy" your NFTs for 0 ETH.

Extensions such as the [Revoke Extension](https://chrome.google.com/webstore/detail/revokecash/nmniboccheadcclilkfkonokbcoceced) or [Pocket Universe](https://www.pocketuniverse.app/) can help protect you from these types of scams as they provide warnings when you are about to approve a smart contract. Keeping your approvals to a minimum and regularly [revoking approvals](/learn/approvals/how-to-revoke-token-approvals) (or using [Automated Revoking](/premium/automated-revoking)) can also help protect you from these types of scams, since it limits the amount of damage a scammer can do, especially for marketplace listings.

## Testnet Token Approvals

If you have used test networks like Sepolia, you might notice testnet token approvals listed in your wallet on Revoke.cash. These approvals are **not** dangerous to your real mainnet assets.

::img{src="/assets/images/learn/approvals/what-are-token-approvals/testnet-mainnet-isolation.jpg" alt="Testnet vs Mainnet Isolation" width="1500" height="750"}

Every EVM network is cryptographically isolated by its **chain ID**, which is embedded in every transaction and offchain signature (including [EIP-2612 Permit](/learn/approvals/what-are-eip2612-permit-signatures) and [Permit2](/learn/approvals/what-is-permit2) signatures). An approval signed on a testnet is mathematically invalid on mainnet and cannot be replayed there.

- Testnet tokens have no real-world value, so leaving a testnet approval active does not put your mainnet funds at risk.
- Watch out for social-engineering scams that airdrop fake testnet tokens showing inflated prices to lure you onto phishing sites. Always double-check which network your wallet is connected to before signing anything.
- You do not need to revoke testnet approvals for security, though revoking them on the [Token Approval Checker](/token-approval-checker) is a free way to practice without spending real gas.

## Frequently Asked Questions

::::faq

:::faq-item{question="What is the difference between a token approval and a token transfer?"}
A token transfer immediately moves tokens from your wallet to another address. A token approval does not move your tokens right away; instead, it grants a smart contract permission to transfer up to a specified amount of your tokens later on your behalf.
:::

:::faq-item{question="Why do DeFi apps ask for unlimited token approvals?"}
Granting an onchain token approval requires a gas fee. Many decentralized exchanges and DeFi apps request an unlimited allowance so you only have to pay that approval gas fee once instead of before every swap. However, unlimited approvals remain active indefinitely until you revoke them, which increases your exposure if the protocol is ever exploited.
:::

:::faq-item{question="What is setApprovalForAll on NFTs?"}
`setApprovalForAll` is an ERC-721 and ERC-1155 function that grants a smart contract permission to transfer every NFT you own in a specific collection. Marketplaces like OpenSea and Blur use it so you can list multiple NFTs without approving each one individually, which is why revoking unused marketplace approvals is important.
:::

:::faq-item{question="Do token approvals expire automatically?"}
Standard ERC-20 `approve()` and NFT `setApprovalForAll()` approvals never expire on their own and remain active until you revoke them. Approvals created through [Permit2](/learn/approvals/what-is-permit2) do include an expiration timestamp, though the underlying approval to the Permit2 contract itself does not expire.
:::

:::faq-item{question="How can I check my active token approvals?"}
You can inspect all of your active ERC-20, NFT, and Permit2 approvals across :network-count+ networks using the [Revoke.cash Token Approval Checker](/token-approval-checker). Just enter your wallet address or ENS name to review every approved spender and revoke permissions you no longer need.
:::

:::faq-item{question="Are testnet token approvals dangerous to my mainnet wallet?"}
No. Every EVM network is isolated by its chain ID, so a token approval or Permit/Permit2 signature signed on a testnet (like Sepolia) is invalid on mainnet and cannot affect your real assets. You do not need to revoke testnet approvals, though you should still avoid phishing sites that use fake testnet airdrops as bait.
:::

::::
