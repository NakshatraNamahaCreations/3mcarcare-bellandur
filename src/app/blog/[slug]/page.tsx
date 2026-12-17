import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { FaWhatsapp } from 'react-icons/fa';
import { FiArrowRight, FiCalendar, FiPhone } from 'react-icons/fi';
import FaqSection from '@/components/FaqSection';
import { CtaBanner, PageHero } from '@/components/ui';
import { getPost, posts } from '@/data/blog';
import { services } from '@/data/services';
import { formatDate } from '@/lib/format';
import { site, whatsappLink } from '@/lib/site';

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<'/blog/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.metaTitle ? { absolute: post.metaTitle } : post.title,
    description: post.metaDescription ?? post.excerpt,
    alternates: { canonical: post.canonical ?? `/blog/${post.slug}` },
    openGraph: { type: 'article', images: [post.image], publishedTime: post.date },
  };
}

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export default async function BlogPostPage({ params }: PageProps<'/blog/[slug]'>) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const more = posts.filter((p) => p.slug !== post.slug);

  return (
    <>
      <PageHero
        image={post.image}
        eyebrow={post.category}
        title={post.title}
        subtitle={post.subtitle}
        breadcrumbs={[{ href: '/', label: 'Home' }, { href: '/blog', label: 'Blog' }, { label: post.category }]}
      >
        <p className="mt-5 flex items-center gap-2 text-sm text-white/70">
          <FiCalendar className="text-brand" /> {formatDate(post.date)} · 3M Car Care Studio {site.location}
        </p>
      </PageHero>

      <section className="py-16 lg:py-20">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_340px]">
          <article className="min-w-0">
            <div className="relative mb-10 aspect-[16/9] overflow-hidden">
              <Image src={post.image} alt={post.title} fill sizes="(min-width: 1024px) 800px, 100vw" className="object-cover" />
            </div>
            <div className="space-y-5 text-[16px] leading-[1.85] text-ink-soft">
              {post.intro.map((p, i) => (
                <p key={i} className={i === 0 ? 'text-lg text-ink' : ''}>
                  {p}
                </p>
              ))}
            </div>
            {post.sections.map((s) => (
              <section key={s.heading} id={slugify(s.heading)} className="mt-12 scroll-mt-32">
                <h2 className="border-l-4 border-brand pl-4 text-2xl font-extrabold sm:text-[28px]">{s.heading}</h2>
                <div className="mt-5 space-y-4 text-[16px] leading-[1.85] text-ink-soft">
                  {s.paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </section>
            ))}

            <div className="mt-14 flex flex-col items-start justify-between gap-6 bg-night p-8 text-white sm:flex-row sm:items-center">
              <div>
                <p className="eyebrow">Book a consultation</p>
                <h3 className="mt-3 text-2xl font-extrabold">Talk to Our Team About Your Car</h3>
                <p className="mt-2 text-sm text-white/70">
                  Visit our {site.location} studio or send an enquiry — we&apos;ll help you pick the right solution for your vehicle.
                </p>
              </div>
              <Link href="/contact#enquiry" className="btn-primary shrink-0">
                Enquire Now <FiArrowRight />
              </Link>
            </div>
          </article>

          <aside className="space-y-8 lg:sticky lg:top-40 lg:self-start">
            <div className="border border-line p-6">
              <h3 className="font-heading text-sm font-extrabold tracking-widest uppercase">In this article</h3>
              <ol className="mt-4 space-y-2.5 text-sm">
                {post.sections.map((s) => (
                  <li key={s.heading}>
                    <a href={`#${slugify(s.heading)}`} className="text-muted transition hover:text-brand">
                      {s.heading}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
            <div className="border-t-4 border-brand bg-soft p-6">
              <h3 className="text-lg font-extrabold">Need expert advice?</h3>
              <p className="mt-2 text-sm text-muted">Speak with our team at the {site.location} studio.</p>
              <a href={site.phoneHref} className="btn-primary mt-5 w-full">
                <FiPhone /> {site.phone}
              </a>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn mt-3 w-full bg-whatsapp text-white hover:brightness-95">
                <FaWhatsapp className="text-base" /> WhatsApp Us
              </a>
            </div>
            <div className="border border-line p-6">
              <h3 className="font-heading text-sm font-extrabold tracking-widest uppercase">Our services</h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/services/${s.slug}`} className="flex items-center gap-2 text-muted transition hover:text-brand">
                      <span className="h-1.5 w-1.5 bg-brand" /> {s.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <FaqSection faqs={post.faqs} eyebrow="Frequently asked questions" className="bg-soft" />

      <section className="py-20">
        <div className="container-x">
          <h2 className="mb-8 text-2xl font-extrabold sm:text-3xl">More Car Care Guides</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {more.map((p) => (
              <Link key={p.slug} href={`/blog/${p.slug}`} className="group border border-line transition hover:border-brand hover:shadow-lg">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image src={p.image} alt={p.title} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition duration-500 group-hover:scale-105" />
                </div>
                <div className="p-5">
                  <span className="font-heading text-[10px] font-extrabold tracking-widest text-brand uppercase">{p.category}</span>
                  <h3 className="mt-2 leading-snug font-bold group-hover:text-brand">{p.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner eyebrow="Ready to get started?" title="Give Your Car the Care It Deserves" />
    </>
  );
}
