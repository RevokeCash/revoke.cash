import { getChainIdFromSlug, getChainName, getChainSlug, SUPPORTED_CHAINS } from '@revoke.cash/core/chains';
import SharedLayout from 'app/layouts/SharedLayout';
import Breadcrumb from 'components/common/Breadcrumb';
import ChainDescription from 'components/common/ChainDescription';
import ChainLogo from 'components/common/ChainLogo';
import Href from 'components/common/Href';
import JsonLd from 'components/common/JsonLd';
import Prose from 'components/common/Prose';
import RichText from 'components/common/RichText';
import ChainExploitsSection from 'components/token-approval-checker/ChainExploitsSection';
import ChainFaqSection from 'components/token-approval-checker/ChainFaqSection';
import ChainQuickFacts from 'components/token-approval-checker/ChainQuickFacts';
import ChainTopSpendersSection from 'components/token-approval-checker/ChainTopSpendersSection';
import PopularNetworksSection from 'components/token-approval-checker/PopularNetworksSection';
import { locales } from 'lib/i18n/routing';
import { getEstimatedRevokeCost, getTopSpendersForChain } from 'lib/utils/chain-stats.server';
import { getAllExploits } from 'lib/utils/exploits.server';
import { getSeoMetadata } from 'lib/utils/metadata';
import { getOpenGraphImageUrl } from 'lib/utils/og';
import { buildWebApplicationJsonLd } from 'lib/utils/structured-data';
import type { Metadata, NextPage } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import TokenApprovalCheckerChainSelect from './TokenApprovalCheckerChainSelect';
import TokenApprovalCheckerSearchBox from './TokenApprovalCheckerSearchBox';

interface Props {
  params: Promise<Params>;
}

interface Params {
  locale: string;
  slug: string;
}

export const dynamic = 'error';
export const dynamicParams = false;
export const revalidate = 900;

export const generateStaticParams = () => {
  const slugs = SUPPORTED_CHAINS.map(getChainSlug);
  return locales.flatMap((locale) => slugs.map((slug) => ({ locale, slug })));
};

export const generateMetadata = async ({ params }: Props): Promise<Metadata> => {
  const { locale, slug } = await params;

  const t = await getTranslations({ locale });
  const chainId = getChainIdFromSlug(slug);
  const chainName = getChainName(chainId);

  return {
    title: t('token_approval_checker.meta.title', { chainName }),
    description: t('token_approval_checker.meta.description', { chainName }),
    ...getSeoMetadata(`/token-approval-checker/${slug}`, locale),
    openGraph: {
      images: getOpenGraphImageUrl(`/token-approval-checker/${slug}`, locale),
    },
  };
};

const TokenApprovalCheckerPage: NextPage<Props> = async ({ params }) => {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const chainId = getChainIdFromSlug(slug);
  const chainName = getChainName(chainId);

  const [t, exploits, estimatedRevokeCost, topSpenders] = await Promise.all([
    getTranslations({ locale }),
    getAllExploits(locale),
    getEstimatedRevokeCost(chainId),
    getTopSpendersForChain(chainId),
  ]);

  const webApplicationJsonLd = buildWebApplicationJsonLd({
    name: t('token_approval_checker.meta.title', { chainName }),
    description: t('token_approval_checker.meta.description', { chainName }),
    pathname: `/token-approval-checker/${slug}`,
    locale,
  });

  return (
    <SharedLayout padding>
      <JsonLd data={webApplicationJsonLd} />
      <div className="flex flex-col items-center m-auto gap-4 max-w-3xl w-full">
        <div className="flex flex-wrap items-center justify-between gap-3 w-full">
          <Breadcrumb
            className="mb-0"
            pages={[
              { name: t('token_approval_checker.hub.title'), href: '/token-approval-checker' },
              { name: chainName },
            ]}
          />
          <div className="not-prose shrink-0">
            <TokenApprovalCheckerChainSelect chainId={chainId} />
          </div>
        </div>
        <div className="flex flex-col items-center w-full gap-5 mt-2">
          <h1 className="text-4xl md:text-5xl not-prose items-center gap-2 text-center">
            <ChainLogo chainId={chainId} size={56} className="inline align-middle" />{' '}
            <div className="inline align-middle">{t('token_approval_checker.title', { chainName })}</div>
          </h1>
          <TokenApprovalCheckerSearchBox chainId={chainId} placeholder={t('common.nav.search')} />
          <ChainQuickFacts chainId={chainId} estimatedRevokeCost={estimatedRevokeCost} />
        </div>
        <Prose className="max-w-3xl w-full mt-4 pt-8 border-t border-zinc-200 dark:border-zinc-800">
          <div className="[&>h2]:mt-0">
            <ChainDescription chainId={chainId} headingElement="h2" />
          </div>
          <p>
            <RichText>
              {(tags) =>
                t.rich('networks.learn_how_to_add_to_wallet', {
                  ...tags,
                  chainName,
                  'add-network-link': (children) => (
                    <Href href={`/learn/wallets/add-network/${getChainSlug(chainId)}`} underline="hover" html router>
                      {children}
                    </Href>
                  ),
                })
              }
            </RichText>
          </p>
          <h2 className="text-left">{t('token_approval_checker.what_are_token_approvals.title', { chainName })}</h2>
          <p>
            <RichText>
              {(tags) => t.rich('token_approval_checker.what_are_token_approvals.content', { ...tags, chainName })}
            </RichText>
          </p>
          <h2>{t('token_approval_checker.how_to_revoke.title', { chainName })}</h2>
          <p>
            <RichText>
              {(tags) => t.rich('token_approval_checker.how_to_revoke.content', { ...tags, chainName })}
            </RichText>
          </p>
          <ChainTopSpendersSection chainId={chainId} chainName={chainName} spenders={topSpenders} />
          <ChainExploitsSection chainId={chainId} chainName={chainName} exploits={exploits} />
          <ChainFaqSection chainId={chainId} chainName={chainName} estimatedRevokeCost={estimatedRevokeCost} />
          <PopularNetworksSection currentChainId={chainId} />
        </Prose>
      </div>
    </SharedLayout>
  );
};

export default TokenApprovalCheckerPage;
