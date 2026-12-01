import type { ReactNode } from 'react';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  children?: ReactNode;
  as?: 'h1' | 'h2' | 'h3';
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  children,
  as: Tag = 'h2',
}: SectionHeadingProps) {
  return (
    <div className="section-heading">
      {eyebrow && <span className="section-heading__eyebrow">{eyebrow}</span>}
      <Tag className="section-heading__title">{title}</Tag>
      {description && <p className="section-heading__desc">{description}</p>}
      {children}
    </div>
  );
}
