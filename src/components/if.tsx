interface IfProps {
  condition: boolean;
  else?: React.ReactNode;
  children: React.ReactNode | ((isActive: boolean) => React.ReactNode);
}

export const If = ({ condition, else: elseBlock, children }: IfProps) => {
  if (typeof children === 'function') {
    return children(condition);
  }

  return condition ? children : elseBlock ?? null;
};
