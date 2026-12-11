import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

const PrivateLayout = ({ children }: Props) => {
  if (process.env.NODE_ENV === 'production') notFound();
  return children;
};

export default PrivateLayout;
