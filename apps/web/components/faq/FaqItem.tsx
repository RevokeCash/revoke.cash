'use client';

import { ChevronDownIcon, HashtagIcon } from '@heroicons/react/24/outline';
import { Disclosure, DisclosureButton, DisclosurePanel } from 'components/common/Disclosure';
import Href from 'components/common/Href';
import Prose from 'components/common/Prose';
import React, { type ReactNode } from 'react';
import { twMerge } from 'tailwind-merge';

interface Props {
  question: string;
  slug: string;
  children: ReactNode;
  wrapper?: 'p' | 'div';
  heading?: 'h2' | 'h3';
}

const FaqItem = ({ question, slug, children, wrapper, heading = 'h2' }: Props) => {
  return (
    <Disclosure id={slug} openOnHash className="py-4 w-full relative group">
      {({ isOpen, open }) => (
        <>
          <dt className="relative">
            <DisclosureButton className="flex gap-2 w-full items-center justify-between text-left cursor-pointer">
              {React.createElement(heading, { className: 'text-lg not-prose' }, question)}
              <ChevronDownIcon
                className={twMerge(isOpen ? 'rotate-180' : 'rotate-0', 'h-6 w-6 transition-transform shrink-0')}
              />
            </DisclosureButton>
            <div className="absolute top-0 -right-8 h-full w-8 z-10">
              <Href
                href={`#${slug}`}
                underline="none"
                router
                onClick={open}
                aria-label={question}
                className="flex h-full items-center"
              >
                <HashtagIcon className="h-6 w-6 ml-2 shrink-0 hidden group-hover:flex" />
              </Href>
            </div>
          </dt>
          <DisclosurePanel as="dd" className="mt-2">
            <Prose>{React.createElement(wrapper ?? 'p', {}, children)}</Prose>
          </DisclosurePanel>
        </>
      )}
    </Disclosure>
  );
};

export default FaqItem;
