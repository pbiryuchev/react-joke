import type { JSX } from 'react';
import { Fragment } from 'react/jsx-runtime';

interface ForProps<T> {
  of: T[];
  children: (item: T, index: number) => React.ReactNode;
  empty?: JSX.Element | (() => JSX.Element) | React.ReactNode;
  keyExtractor?: (item: T, index: number) => string | number;
  as?: keyof JSX.IntrinsicElements;
  className?: string;
}

export const For = <T,>({
  of,
  children,
  empty,
  keyExtractor,
  as: Tag = 'ul',
  className,
}: ForProps<T>): React.ReactNode => {
  if (!of.length || !Array.isArray(of)) {
    return typeof empty === 'function' ? empty() : empty ?? null;
  }

  return (
    <Tag className={className}>
      {of.map((item, index) => (
        <Fragment key={keyExtractor ? keyExtractor(item, index) : index}>
          {children(item, index)}
        </Fragment>
      ))}
    </Tag>
  );
};
