import SharedLayout from 'app/layouts/SharedLayout';
import AccountShell from 'components/account/AccountShell';
import { getServerAuthSession } from 'lib/api/auth';
import { AuthSessionProvider } from 'lib/hooks/auth/AuthSessionProvider';
import NextIntlClientProvider from 'lib/i18n/NextIntlClientProvider';
import type { Metadata } from 'next';
import { getMessages, getTranslations } from 'next-intl/server';

interface Props {
  children: React.ReactNode;
  params: Promise<Params>;
}

interface Params {
  locale: string;
}

export const generateMetadata = async ({ params }: Props): Promise<Metadata> => {
  const { locale } = await params;
  const t = await getTranslations({ locale });

  return {
    title: t('account.meta.title'),
    description: t('account.meta.description'),
    robots: { index: false, follow: false },
  };
};

const AccountLayout = async ({ children, params }: Props) => {
  const { locale } = await params;
  const session = await getServerAuthSession();
  const messages = await getMessages({ locale });

  return (
    <SharedLayout searchBar padding>
      <div className="w-full max-w-7xl mx-auto">
        <AuthSessionProvider initialSession={session}>
          {/* The checkout modal on this page uses premium.checkout strings, so it ships that namespace too */}
          <NextIntlClientProvider
            messages={{
              common: messages.common,
              account: messages.account,
              address: messages.address,
              premium: messages.premium,
            }}
          >
            <AccountShell>{children}</AccountShell>
          </NextIntlClientProvider>
        </AuthSessionProvider>
      </div>
    </SharedLayout>
  );
};

export default AccountLayout;
