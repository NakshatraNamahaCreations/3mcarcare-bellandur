import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { FiArrowRight, FiCalendar } from 'react-icons/fi';
import FaqSection from '@/components/FaqSection';
import { CtaBanner, PageHero, SectionHeading } from '@/components/ui';
import { posts } from '@/data/blog';
import { blogFaqs } from '@/data/faqs';
import { formatDate } from '@/lib/format';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: { absolute: 'Car Care Tips & Guides for Bangalore | 3M Bellandur' },
  description:
    'Car care tips for Bangalore drivers: guides on ceramic coating, sun control film, interior cleaning and road-trip prep from our 3M Bellandur studio.',
  alternates: { canonical: 'https://www.3mcarcarebellandur.com/blog/' },
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        image="/images/blog-img.png"
        eyebrow="Latest blogs"
        title={
          <>
            Car Care Tips, Guides &amp; <span className="text-brand">Expert Insights</span>
          </>
        }
        subtitle="Expert advice to help you protect, maintain and enhance your car with confidence."
        breadcrumbs={[{ href: '/', label: 'Home' }, { label: 'Blog' }]}
      />

      <section className="py-20 lg:py-24">
        <div className="container-x">
          <SectionHeading eyebrow="Latest car care insights" title="Helpful Guides for Every Car Owner">
            <p>
              Explore practical tips and expert insights on car protection, detailing, coatings and styling to make better choices
              for your vehicle.
            </p>
          </SectionHeading>
          <div className="grid gap-6 md:grid-cols-2">
            {posts.map((p) => (
              <Link key={p.slug} href={`/blog/${p.slug}`} className="group flex flex-col border border-line bg-white transition hover:border-brand hover:shadow-xl">
                <div className="relative aspect-[16/9] overflow-hidden">
                  <Image src={p.image} alt={p.title} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover transition duration-500 group-hover:scale-105" />
                  <span className="absolute top-4 left-4 bg-brand px-3 py-1 font-heading text-[10px] font-extrabold tracking-widest text-white uppercase">
                    {p.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <p className="flex items-center gap-2 text-xs text-muted">
                    <FiCalendar className="text-brand" /> {formatDate(p.date)}
                  </p>
                  <h3 className="mt-3 text-xl leading-snug font-extrabold transition group-hover:text-brand">{p.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{p.excerpt}</p>
                  <span className="mt-6 inline-flex items-center gap-1.5 font-heading text-[13px] font-extrabold text-brand">
                    Read More <FiArrowRight className="transition group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FaqSection faqs={blogFaqs} className="bg-soft" />
      <CtaBanner eyebrow="Ready to get started?" title="Give Your Car the Care It Deserves">
        <p>
          Looking for professional car protection, detailing or styling? Visit our {site.location} studio and let our team help you
          find the right solution for your vehicle.
        </p>
      </CtaBanner>
    </>
  );
}
