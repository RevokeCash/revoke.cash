'use client';

import {
  type ButtonHTMLAttributes,
  createContext,
  type ElementType,
  type ReactNode,
  useContext,
  useEffect,
  useId,
  useState,
} from 'react';
import { twMerge } from 'tailwind-merge';

interface DisclosureState {
  isOpen: boolean;
  panelId: string;
  open: () => void;
  toggle: () => void;
}

const DisclosureContext = createContext<DisclosureState | null>(null);

const useDisclosureContext = (): DisclosureState => {
  const context = useContext(DisclosureContext);
  if (!context) throw new Error('Disclosure subcomponents must be rendered inside <Disclosure>');
  return context;
};

interface DisclosureProps {
  id?: string;
  openOnHash?: boolean;
  className?: string;
  children: ReactNode | ((state: DisclosureState) => ReactNode);
}

export const Disclosure = ({ id, openOnHash = false, className, children }: DisclosureProps) => {
  const generatedId = useId();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!openOnHash || !id) return;

    const syncWithHash = () => {
      if (window.location.hash === `#${id}`) setIsOpen(true);
    };

    syncWithHash();
    window.addEventListener('hashchange', syncWithHash);
    return () => window.removeEventListener('hashchange', syncWithHash);
  }, [id, openOnHash]);

  const state: DisclosureState = {
    isOpen,
    panelId: id ? `${id}-panel` : `${generatedId}-panel`,
    open: () => setIsOpen(true),
    toggle: () => setIsOpen((previousOpen) => !previousOpen),
  };

  return (
    <DisclosureContext.Provider value={state}>
      <div id={id} className={className}>
        {typeof children === 'function' ? children(state) : children}
      </div>
    </DisclosureContext.Provider>
  );
};

interface DisclosureButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
}

export const DisclosureButton = ({ children, onClick, ...props }: DisclosureButtonProps) => {
  const { isOpen, panelId, toggle } = useDisclosureContext();

  return (
    <button
      type="button"
      aria-expanded={isOpen}
      aria-controls={panelId}
      onClick={(event) => {
        toggle();
        onClick?.(event);
      }}
      {...props}
    >
      {children}
    </button>
  );
};

interface DisclosurePanelProps {
  as?: ElementType;
  className?: string;
  children: ReactNode;
}

export const DisclosurePanel = ({ as: Component = 'div', className, children }: DisclosurePanelProps) => {
  const { isOpen, panelId } = useDisclosureContext();

  return (
    <Component id={panelId} className={twMerge(className, !isOpen && 'hidden')}>
      {children}
    </Component>
  );
};
