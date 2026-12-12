import { isAutoRevokeSupportedChain } from '@revoke.cash/core/auto-revoke/config';
import { getChainNativeToken, isTestnetChain } from '@revoke.cash/core/chains';
import { BATCH_REVOKE_FEE } from 'components/allowances/controls/batch-revoke/fee';
import JsonLd from 'components/common/JsonLd';
import Faq from 'components/faq/Faq';
import FaqItem from 'components/faq/FaqItem';
import type { EstimatedRevokeCost } from 'lib/utils/chain-stats.server';
import { buildFaqPageJsonLd } from 'lib/utils/structured-data';
import { useTranslations } from 'next-intl';

interface Props {
  chainId: number;
  chainName: string;
  estimatedRevokeCost: EstimatedRevokeCost | null;
}

const ChainFaqSection = ({ chainId, chainName, estimatedRevokeCost }: Props) => {
  const t = useTranslations();

  const nativeToken = getChainNativeToken(chainId);
  const autoRevokeKey = isAutoRevokeSupportedChain(chainId) ? 'auto_revoke_supported' : 'auto_revoke_unsupported';

  const items = [
    {
      slug: 'revoke-cost',
      question: t('token_approval_checker.faq.cost.question', { chainName }),
      answer: getCostAnswer(chainId, chainName, nativeToken, estimatedRevokeCost, t),
    },
    {
      slug: 'disconnect-vs-revoke',
      question: t('token_approval_checker.faq.disconnect.question', { chainName }),
      answer: t('token_approval_checker.faq.disconnect.answer', { chainName }),
    },
    {
      slug: 'automated-revoking',
      question: t(`token_approval_checker.faq.${autoRevokeKey}.question`, { chainName }),
      answer: t(`token_approval_checker.faq.${autoRevokeKey}.answer`, { chainName }),
    },
  ];

  const faqJsonLd = buildFaqPageJsonLd(items);

  return (
    <section className="mt-10 pt-8 border-t border-zinc-200 dark:border-zinc-800">
      <JsonLd data={faqJsonLd} />
      <h2 className="mt-0">{t('token_approval_checker.faq.title', { chainName })}</h2>
      <Faq>
        {items.map((item) => (
          <FaqItem key={item.slug} slug={item.slug} question={item.question} heading="h3">
            {item.answer}
          </FaqItem>
        ))}
      </Faq>
    </section>
  );
};

const getCostAnswer = (
  chainId: number,
  chainName: string,
  nativeToken: string,
  estimatedRevokeCost: EstimatedRevokeCost | null,
  t: ReturnType<typeof useTranslations>,
): string => {
  if (isTestnetChain(chainId)) {
    return t('token_approval_checker.faq.cost.answer_testnet', { chainName, nativeToken });
  }

  const batchFee = BATCH_REVOKE_FEE.toFixed(2);

  if (estimatedRevokeCost) {
    return t('token_approval_checker.faq.cost.answer_with_estimate', {
      chainName,
      nativeToken,
      costUsd: estimatedRevokeCost.usdFormatted,
      costNative: estimatedRevokeCost.nativeFormatted,
      batchFee,
    });
  }

  return t('token_approval_checker.faq.cost.answer', { chainName, nativeToken, batchFee });
};

export default ChainFaqSection;
