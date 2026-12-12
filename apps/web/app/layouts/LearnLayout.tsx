import Breadcrumb from 'components/common/Breadcrumb';
import Divider from 'components/common/Divider';
import PageNavigation from 'components/common/PageNavigation';
import ArticleMeta from 'components/learn/ArticleMeta';
import Sidebar from 'components/learn/Sidebar';
import NextIntlClientProvider from 'lib/i18n/NextIntlClientProvider';
import type { BreadcrumbEntry, ContentMeta, ISidebarEntry } from 'lib/types';
import { useMessages, useTranslations } from 'next-intl';
import SharedLayout from './SharedLayout';

interface Props {
  children: React.ReactNode;
  searchBar?: boolean;
  sidebarEntries: ISidebarEntry[];
  slug: string[];
  meta: ContentMeta;
  breadcrumbs?: BreadcrumbEntry[];
}

// TODO: Make this into a nested layout
const LearnLayout = ({ children, searchBar, sidebarEntries, slug, meta, breadcrumbs: customBreadcrumbs }: Props) => {
  const messages = useMessages();
  const t = useTranslations();

  const breadcrumbs: BreadcrumbEntry[] = customBreadcrumbs ?? [
    { name: t('common.nav.learn'), href: '/learn' },
    ...slug.slice(0, slug.length - 1).map((slugPart, index) => ({
      name: t(`learn.sidebar.${slugPart}`),
      href: `/learn/${slug.slice(0, index + 1).join('/')}`,
    })),
    ...(meta.sidebarTitle ? [{ name: meta.sidebarTitle }] : []),
  ];

  return (
    <SharedLayout searchBar={searchBar} padding>
      <div className="max-w-6xl w-full mx-auto grow">
        <div className="flex flex-col min-w-0 lg:flex-row gap-4 lg:gap-8">
          <NextIntlClientProvider messages={{ common: messages.common, learn: messages.learn }}>
            <Sidebar entries={sidebarEntries} />
          </NextIntlClientProvider>
          <div className="min-w-0 w-full">
            <div className="pl-2 pt-2">
              <Breadcrumb pages={breadcrumbs} />
            </div>
            {children}
            <Divider className="my-6" />
            <PageNavigation currentPath={`/learn/${slug.join('/')}`} pages={sidebarEntries} />
            <ArticleMeta meta={meta} />
          </div>
        </div>
      </div>
    </SharedLayout>
  );
};

export default LearnLayout;
