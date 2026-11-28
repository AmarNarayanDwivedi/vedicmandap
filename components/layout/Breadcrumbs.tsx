import Link from "next/link";

function ChevronRight() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-sand" aria-hidden="true">
      <path d="M9 18l6-6-6-6" />
    </svg>
  );
}

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export default function Breadcrumbs({ items }: BreadcrumbsProps) {
  // If caller passes Home as first item, strip it to prevent duplicate Home
  const displayItems = items[0]?.label.toLowerCase() === "home" ? items.slice(1) : items;

  return (
    <nav aria-label="Breadcrumb" className="mb-2">
      <ol className="flex items-center space-x-2 text-sm text-charcoal/60">
        <li>
          <Link href="/" className="hover:text-charcoal transition-colors">
            Home
          </Link>
        </li>
        {displayItems.map((item, index) => {
          const isLast = index === displayItems.length - 1;
          return (
            <li key={item.href || item.label} className="flex items-center space-x-2">
              <ChevronRight />
              {isLast || !item.href ? (
                <span className="text-charcoal font-medium" aria-current={isLast ? "page" : undefined}>
                  {item.label}
                </span>
              ) : (
                <Link href={item.href} className="hover:text-charcoal transition-colors">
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
