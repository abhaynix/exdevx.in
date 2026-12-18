import React from 'react';
import { cn } from '../../lib/cn';

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  size?: 'default' | 'narrow' | 'wide';
}

export const Container: React.FC<ContainerProps> = ({
  children,
  className,
  size = 'default',
  ...props
}) => {
  const sizeClasses = {
    narrow: 'max-w-[880px]',
    default: 'max-w-[1200px]',
    wide: 'max-w-[1200px]',
  };

  return (
    <div
      className={cn('mx-auto w-full px-[20px]', sizeClasses[size], className)}
      {...props}
    >
      {children}
    </div>
  );
};
