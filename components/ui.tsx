import type { ReactNode } from 'react';
import Link from 'next/link';
import type { LucideIcon } from 'lucide-react';
import {
  ArrowRight,
  AudioLines,
  Bot,
  BriefcaseBusiness,
  Cable,
  ChartNoAxesCombined,
  Code2,
  Lightbulb,
  MapPinned,
  MessageSquareText,
  MonitorSmartphone,
  MousePointerClick,
  SearchCheck,
  ShoppingCart,
  Smartphone,
  Sparkles,
  TrendingUp,
  Workflow,
} from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  AudioLines,
  Bot,
  BriefcaseBusiness,
  Cable,
  ChartNoAxesCombined,
  Code2,
  Lightbulb,
  MapPinned,
  MessageSquareText,
  MonitorSmartphone,
  MousePointerClick,
  SearchCheck,
  ShoppingCart,
  Smartphone,
  Sparkles,
  TrendingUp,
  Workflow,
};

export function AppIcon({
  name,
  className = 'size-5',
}: {
  name: string;
  className?: string;
}) {
  const Icon = iconMap[name] || Sparkles;

  return <Icon className={className} aria-hidden="true" />;
}

export function JsonLd({
  data,
}: {
  data: Record<string, unknown> | Array<Record<string, unknown>>;
}) {
  const json = JSON.stringify(data).replace(/</g, '\\u003c');

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}

export function Section({
  id,
  eyebrow,
  title,
  description,
  children,
  className = '',
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={'section-space scroll-mt-24 ' + className}
    >
      <div className="container-shell">
        <div className="mb-10 max-w-3xl">
          {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
          <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            {title}
          </h2>
          {description ? (
            <p className="mt-4 text-pretty text-lg leading-8 text-[var(--muted)]">
              {description}
            </p>
          ) : null}
        </div>
        {children}
      </div>
    </section>
  );
}

export function PageIntro({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-[var(--border)] py-20 sm:py-28">
      <div className="tech-grid absolute inset-0 opacity-40" aria-hidden="true" />
      <div className="container-shell relative">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="max-w-4xl text-balance text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        <p className="mt-6 max-w-3xl text-pretty text-lg leading-8 text-[var(--muted)] sm:text-xl">
          {description}
        </p>
      </div>
    </section>
  );
}

export function Breadcrumbs({
  items,
}: {
  items: Array<{ label: string; href: string }>;
}) {
  return (
    <nav aria-label="Breadcrumb" className="mb-8">
      <ol className="flex flex-wrap items-center gap-2 text-sm text-[var(--muted)]">
        {items.map(function renderItem(item, index) {
          const isLast = index === items.length - 1;

          return (
            <li key={item.href} className="flex items-center gap-2">
              {index > 0 ? <span aria-hidden="true">/</span> : null}
              {isLast ? (
                <span aria-current="page" className="text-[var(--foreground)]">
                  {item.label}
                </span>
              ) : (
                <Link href={item.href} className="hover:text-[var(--accent)]">
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export function EmptyState({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="surface col-span-full p-8 text-center">
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="mt-2 text-[var(--muted)]">{description}</p>
    </div>
  );
}

export function TextLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2 font-semibold text-[var(--accent)] hover:underline"
    >
      {children}
      <ArrowRight className="size-4" aria-hidden="true" />
    </Link>
  );
}
