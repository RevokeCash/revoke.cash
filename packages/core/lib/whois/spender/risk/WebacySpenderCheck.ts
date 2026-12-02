import { ChainId } from '@revoke.cash/core/chains/ids';
import { RequestQueue } from '@revoke.cash/core/request-queue';
import type { RiskFactor } from '@revoke.cash/core/risk';
import type { SpenderData } from '@revoke.cash/core/whois';
import ky from 'ky';
import type { Address } from 'viem';

interface WebacyTag {
  key: string;
  type?: string;
  severity?: number;
}

// Webacy gives every tag a severity. From 7 up it is a strong indicator, such as a confirmed hack, sanctions or phishing
// (https://docs.webacy.com/severity-levels). Only addressRisk tags say that the address itself is malicious: tokenRisk
// and marketRisk tags with a high severity (e.g. is_fake_token) describe a token, not the spender.
const STRONG_SEVERITY = 7;

export class WebacySpenderCheck {
  private queue: RequestQueue;

  constructor(private apiKey?: string) {
    // Webacy has requested that we limit the number of requests to 30 per second
    this.queue = new RequestQueue(`webacy:${apiKey}`, { interval: 1000, intervalCap: 30 });
  }

  async getSpenderData(address: Address, chainId: number): Promise<SpenderData | null> {
    const chainIdentifiers: Record<number, string> = {
      [ChainId.Ethereum]: 'eth',
      [ChainId.Polygon]: 'pol',
      [ChainId.Optimism]: 'opt',
      [ChainId.Arbitrum]: 'arb',
      [ChainId.Base]: 'base',
      [ChainId.BNBChain]: 'bsc',
      [ChainId.Sei]: 'sei',
      [ChainId.RobinhoodChain]: 'robinhood',
    };

    const chainIdentifier = chainIdentifiers[chainId];
    if (!chainIdentifier || !this.apiKey) return null;

    try {
      const data = await this.queue.add(() =>
        ky
          .get(`https://api.webacy.com/addresses/${address}?chain=${chainIdentifier}`, {
            headers: { 'x-api-key': this.apiKey },
          })
          .json<any>(),
      );

      const ALLOWLIST_TAGS = ['trust_list'];
      // Not is_blacklisted: it means that a token contract has a blacklist function, not that the address is on one
      const BLOCKLIST_TAGS = ['blacklist_doubt', 'stealing_attack', 'phishing_activities'];
      const UNSAFE_TAGS = [
        'can_take_back_ownership',
        'transfer_without_approval',
        'restricted_approval',
        'centralized_risk_high',
        'centralized_risk_medium',
        'centralized_risk_low',
      ];

      const BLOCKLIST_CATEGORIES = ['contract_reported'];
      // Not blocklist: since December 2026 Webacy puts unchecked_lowlevel (severity 0.1) in possible_drainer, which
      // flags legit routers such as Uniswap V2 and SushiSwap
      const UNSAFE_CATEGORIES = [
        'poor_developer_practices',
        'contract_brickable',
        'contract_issues',
        'improper_signature_validation',
        'possible_drainer',
      ];

      // Note: We're ignoring fraudulent_malicious since it is too broad (it also holds token tags such as is_fake_token).
      // Instead we check for specific tags
      const IGNORE_CATEGORIES = [
        'governance_issues',
        'miner_manipulable',
        'address_characteristics',
        'fraudulent_malicious',
      ];

      const IGNORE_ADDRESS_RISK_TAGS = ['sanctioned'];

      const isBlocklistTag = (tag: WebacyTag) =>
        BLOCKLIST_TAGS.includes(tag.key) ||
        (tag.type === 'addressRisk' &&
          !IGNORE_ADDRESS_RISK_TAGS.includes(tag.key) &&
          (tag.severity ?? 0) >= STRONG_SEVERITY);

      const riskFactors: RiskFactor[] = (data?.issues ?? []).flatMap((issue: any) => {
        const tags: WebacyTag[] = issue?.tags ?? [];
        const categories = Object.keys(issue?.categories ?? {});

        const tagFactors = tags.flatMap((tag) => {
          if (tag.key === 'is_closed_source') return [{ type: 'closed_source', source: 'webacy' }];
          if (tag.key === 'is_proxy') return [{ type: 'proxy', source: 'webacy' }];
          if (UNSAFE_TAGS.includes(tag.key)) return [{ type: 'unsafe', source: 'webacy' }];
          if (isBlocklistTag(tag)) return [{ type: 'blocklist', source: 'webacy' }];
          if (ALLOWLIST_TAGS.includes(tag.key)) return [{ type: 'allowlist', source: 'webacy' }];
          return [];
        });

        const categoryFactors = categories.flatMap((category: string) => {
          // Proxies are included in the contract_issues category, but we want to treat them as a separate risk factor,
          // so we ignore them here and add them in the tagFactors section
          if (category === 'contract_issues') {
            const categoryTags = Object.keys(issue.categories.contract_issues.tags);
            if (categoryTags.length === 1 && categoryTags[0] === 'is_proxy') return [];
          }

          if (IGNORE_CATEGORIES.includes(category)) return [];
          if (UNSAFE_CATEGORIES.includes(category)) return [{ type: 'unsafe', source: 'webacy' }];
          if (BLOCKLIST_CATEGORIES.includes(category)) return [{ type: 'blocklist', source: 'webacy' }];
          return [{ type: category, source: 'webacy' }];
        });

        return [...tagFactors, ...categoryFactors];
      });

      return { riskFactors };
    } catch {
      return null;
    }
  }
}
