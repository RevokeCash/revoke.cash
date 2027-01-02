import { RequestQueue } from '@revoke.cash/core/request-queue';
import type { RiskFactor } from '@revoke.cash/core/risk';
import type { SpenderData } from '@revoke.cash/core/whois';
import ky from 'ky';
import type { Address } from 'viem';

interface BlockscoutTag {
  slug: string;
  name: string;
  tagType: string;
}

interface BlockscoutMetadata {
  addresses?: Record<string, { tags?: BlockscoutTag[] }>;
}

// Blockscout's metadata service collects address tags from OLI, ChainPatrol, imported explorer labels and its own admins
// (https://docs.blockscout.com/devs/metadata-service). The protocol tag names the project, as our spender names do. We do
// not use the name tags: many are contract names ("MagpieRouterV2") and some are wrong.
// No curated safe spender (775 in our labels) has one of these generic tags. We do not use "blocked" and the sanctions
// tags: they are also on the 1inch CHI token, and Webacy already reports sanctions.
const BLOCKLIST_SLUGS = ['phish--hack', 'attacker'];
// ChainPatrol reports this tag and Blockscout only passes it on, so its risk factor names ChainPatrol as the source
const CHAINPATROL_BLOCKLIST_SLUG = 'phish--hack-chainpatrol';
const EXPLOIT_SLUGS = ['exploit'];

export class BlockscoutSpenderCheck {
  // Blockscout publishes no limit for the metadata service. p-queue, not Upstash, so that the checks cost no Redis commands
  private queue = new RequestQueue('blockscout-metadata', { interval: 1000, intervalCap: 10 }, 'p-queue');

  async getSpenderData(address: Address, chainId: number): Promise<SpenderData | null> {
    try {
      const metadata = await this.queue.add(() =>
        ky
          .get('https://metadata.services.blockscout.com/api/v1/metadata', {
            searchParams: { addresses: address, chainId },
          })
          .json<BlockscoutMetadata>(),
      );

      const tags = Object.values(metadata.addresses ?? {})[0]?.tags ?? [];

      const name = tags.find((tag) => tag.tagType === 'protocol')?.name.trim();
      const riskFactors: RiskFactor[] = tags.flatMap((tag) => {
        if (tag.tagType !== 'generic') return [];
        if (BLOCKLIST_SLUGS.includes(tag.slug)) return [{ type: 'blocklist', source: 'blockscout' }];
        if (tag.slug === CHAINPATROL_BLOCKLIST_SLUG) return [{ type: 'blocklist', source: 'chainpatrol' }];
        if (EXPLOIT_SLUGS.includes(tag.slug)) return [{ type: 'exploit', source: 'blockscout' }];
        return [];
      });

      if (!name && riskFactors.length === 0) return null;
      return { name, riskFactors };
    } catch {
      return null;
    }
  }
}
