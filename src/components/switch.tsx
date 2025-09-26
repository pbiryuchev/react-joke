/* eslint-disable @typescript-eslint/no-explicit-any */
import { Children, isValidElement, type ReactNode } from 'react';

interface CaseProps<T extends string | number> {
  value: T;
  children: ReactNode;
}

interface DefaultProps {
  children: ReactNode;
}

interface SwitchProps<T extends string | number> {
  value: T;
  children: ReactNode;
}

const isCaseComponent = <T extends string | number>(
  child: unknown
): child is React.ReactElement<CaseProps<T>> => {
  if (!isValidElement(child)) return false;

  const props = child.props as any;
  return 'value' in props && props.value !== undefined;
};

const isDefaultComponent = (
  child: unknown
): child is React.ReactElement<DefaultProps> => {
  if (!isValidElement(child)) return false;

  const props = child.props as any;
  return !('value' in props);
};

const Case = <T extends string | number>({ children }: CaseProps<T>) =>
  children;

const Default = ({ children }: DefaultProps) => children;

const Switch = <T extends string | number>({
  value,
  children,
}: SwitchProps<T>) => {
  let match: ReactNode = null;
  let defaultCase: ReactNode = null;

  Children.forEach(children, (child) => {
    if (!isValidElement(child)) return;
    if (match) return;

    if (isCaseComponent<T>(child)) {
      if (child.props.value === value) {
        match = child.props.children;
      }
    } else if (isDefaultComponent(child)) {
      defaultCase = child.props.children;
    }
  });

  return match || defaultCase;
};

Switch.Case = Case;
Switch.Default = Default;

export { Switch };
