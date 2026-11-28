import { notFound } from "next/navigation";
import Link from "next/link";
import { getAllGuides, getGuideBySlug } from "@/lib/content";
import { constructMetadata, buildBreadcrumbListJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import { DirectAnswer } from "@/components/content/DirectAnswer";
import CtaBlock from "@/components/whatsapp/CtaBlock";
import { Calendar, ArrowLeft } from "lucide-react";
import { VedicCenterBackground } from "@/components/ui/VedicCenterBackground";

interface GuidePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const guides = getAllGuides();
  return guides.map((g) => ({ slug: g.metadata.slug }));
}

export async function generateMetadata({ params }: GuidePageProps) {
  const { slug } = await params;
  const guideItem = getGuideBySlug(slug);
  if (!guideItem) return {};

  return constructMetadata({
    title: guideItem.metadata.title,
    description: guideItem.metadata.description,
    pathname: `/guides/${guideItem.metadata.slug}`,
    noindex: guideItem.metadata.placeholder || !guideItem.metadata.indexable,
  });
}

export default async function GuideArticlePage({ params }: GuidePageProps) {
  const { slug } = await params;
  const guideItem = getGuideBySlug(slug);

  if (!guideItem) {
    notFound();
  }

  const { metadata, content } = guideItem;

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Guides", href: "/guides" },
    { label: metadata.title },
  ];

  const breadcrumbJsonLd = buildBreadcrumbListJsonLd([
    { name: "Home", url: "/" },
    { name: "Guides", url: "/guides" },
    { name: metadata.title, url: `/guides/${metadata.slug}` },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />

      <div className="bg-[#FAF6EE]/75 backdrop-blur-xs py-4 border-b border-[#E2D5BE]/70">
        <div className="max-w-screen-xl mx-auto px-4 md:px-6">
          <Breadcrumbs items={breadcrumbs} />
        </div>
      </div>

      <div className="py-16 md:py-24 bg-transparent relative overflow-hidden">
        <div className="max-w-screen-xl mx-auto px-4 md:px-6 relative z-10">
          <article className="max-w-3xl mx-auto">
            {/* Header */}
            <div className="mb-12">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="px-3 py-1 rounded-full bg-gold/10 text-gold text-xs font-semibold uppercase tracking-wider">
                  {metadata.category}
                </span>
                <div className="flex items-center gap-1.5 text-xs text-charcoal/50">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Published {metadata.publishedAt}</span>
                </div>
              </div>

              <h1 className="font-heading font-semibold text-3xl sm:text-4xl md:text-5xl text-charcoal tracking-tight mb-6">
                {metadata.title}
              </h1>

              {metadata.directAnswer && (
                <DirectAnswer text={metadata.directAnswer} />
              )}
            </div>

            {/* Content Body */}
            <div className="prose-editorial bg-warm-white p-8 md:p-12 rounded-2xl border border-sand/80 shadow-xs mb-16 whitespace-pre-line text-charcoal/85 leading-relaxed">
              {content}
            </div>

            {/* Back link */}
            <div className="mb-12">
              <Link
                href="/guides"
                className="inline-flex items-center gap-2 text-sm font-semibold text-gold hover:text-charcoal transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to all guides</span>
              </Link>
            </div>

            <CtaBlock
              heading="Plan Your Sacred Vedic Ceremony"
              subheading="Connect with our initiated Acharya team on WhatsApp to confirm auspicious muhurats and custom family rituals."
              context={metadata.title}
            />
          </article>
        </div>
      </div>
    </>
  );
}
