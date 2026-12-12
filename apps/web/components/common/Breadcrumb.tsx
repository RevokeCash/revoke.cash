import { ChevronRightIcon, HomeIcon } from '@heroicons/react/24/outline';
import { buildBreadcrumbListJsonLd } from 'lib/utils/structured-data';
import { useLocale } from 'next-intl';
import { twMerge } from 'tailwind-merge';
import Href from './Href';
import JsonLd from './JsonLd';

interface Props {
  pages: {
    name: string;
    href?: string;
  }[];
  className?: string;
}

const Breadcrumb = ({ pages, className }: Props) => {
  const locale = useLocale();
  const breadcrumbJsonLd = buildBreadcrumbListJsonLd(pages, locale);

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      <nav aria-label="Breadcrumb" className={twMerge('flex mb-4 text-sm md:text-base font-medium', className)}>
        <ol className="flex items-center gap-2 flex-wrap">
          <li>
            <Href
              underline="none"
              href="/"
              className="hover:cursor-pointer hover:opacity-50 hover:bg-zinc-100 duration-100"
              router
              aria-label="Home Page"
            >
              <HomeIcon className="h-5 w-5 shrink-0" />
            </Href>
          </li>
          {pages.map((page) => (
            <li key={page.name} className="flex items-center gap-2">
              <ChevronRightIcon className="h-5 w-5 shrink-0" />
              {page.href ? (
                <Href underline="hover" href={page.href} router>
                  <span>{page.name}</span>
                </Href>
              ) : (
                <span aria-current="page">{page.name}</span>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
};

export default Breadcrumb;
