import React from 'react';

export interface CardProps {
  title: string;
  children: React.ReactNode;
  elevated?: boolean;
}

export function Card({ title, children, elevated = false }: CardProps) {
  return (
    <div data-elevated={elevated}>
      <h3>{title}</h3>
      <div>{children}</div>
    </div>
  );
}
