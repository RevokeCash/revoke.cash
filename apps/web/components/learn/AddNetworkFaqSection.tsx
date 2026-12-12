import { getChainFreeRpcUrl, getChainName, getChainNativeToken, getChainSlug } from '@revoke.cash/core/chains';
import Href from 'components/common/Href';
import JsonLd from 'components/common/JsonLd';
import Faq from 'components/faq/Faq';
import FaqItem from 'components/faq/FaqItem';
import { buildFaqPageJsonLd } from 'lib/utils/structured-data';
import { useTranslations } from 'next-intl';

interface Props {
  chainId: number;
}

const AddNetworkFaqSection = ({ chainId }: Props) => {
  const t = useTranslations();

  const chainName = getChainName(chainId);
  const chainSlug = getChainSlug(chainId);
  const nativeToken = getChainNativeToken(chainId);
  const rpcUrl = getChainFreeRpcUrl(chainId);

  const items = [
    {
      slug: 'chain-id',
      question: t('learn.add_network.faq.chain_id.question', { chainName }),
      answer: t('learn.add_network.faq.chain_id.answer', { chainName, chainId: String(chainId) }),
    },
    ...(rpcUrl
      ? [
          {
            slug: 'rpc-url',
            question: t('learn.add_network.faq.rpc_url.question', { chainName }),
            answer: t('learn.add_network.faq.rpc_url.answer', { chainName, rpcUrl }),
          },
        ]
      : []),
    {
      slug: 'native-token',
      question: t('learn.add_network.faq.native_token.question', { chainName }),
      answer: t('learn.add_network.faq.native_token.answer', { chainName, nativeToken }),
    },
    {
      slug: 'check-approvals',
      question: t('learn.add_network.faq.check_approvals.question', { chainName }),
      answer: t('learn.add_network.faq.check_approvals.answer', { chainName }),
      linkHref: `/token-approval-checker/${chainSlug}`,
      linkLabel: t('token_approval_checker.title', { chainName }),
    },
  ];

  const faqJsonLd = buildFaqPageJsonLd(items);

  return (
    <section className="mt-8">
      <JsonLd data={faqJsonLd} />
      <h2>{t('learn.add_network.faq.title', { chainName })}</h2>
      <Faq>
        {items.map((item) => (
          <FaqItem key={item.slug} slug={item.slug} question={item.question} heading="h3">
            {item.answer}
            {item.linkHref && (
              <>
                {' '}
                <Href href={item.linkHref} router html underline="hover">
                  {item.linkLabel} →
                </Href>
              </>
            )}
          </FaqItem>
        ))}
      </Faq>
    </section>
  );
};

export default AddNetworkFaqSection;
