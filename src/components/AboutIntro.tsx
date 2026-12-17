import Image from 'next/image';
import Link from 'next/link';
import { FiArrowRight, FiPhoneCall } from 'react-icons/fi';
import { TbCertificate, TbShieldCheck, TbSparkles, TbUserStar } from 'react-icons/tb';
import { site } from '@/lib/site';

const features = [
  { icon: TbShieldCheck, title: 'Paint Protection', body: 'PPF, graphene & ceramic coatings' },
  { icon: TbSparkles, title: 'Detailing & Interiors', body: 'Deep clean, inside and out' },
  { icon: TbUserStar, title: 'Trained Professionals', body: 'Careful, detail-focused work' },
  { icon: TbCertificate, title: 'Genuine 3M Products', body: 'Trusted materials, consistent finish' },
];

export default function AboutIntro() {
  return (
    <section className="relative overflow-hidden py-20 lg:py-28">
      {/* soft background accents */}
      <div aria-hidden className="absolute top-0 right-0 -z-10 hidden h-full w-1/3 bg-soft lg:block" />
      <span
        aria-hidden
        className="pointer-events-none absolute top-8 right-4 -z-10 hidden font-heading lg:block text-[120px] leading-none font-extrabold text-transparent select-none [-webkit-text-stroke:2px_#e9e9e9] lg:text-[180px]"
      >
        3M
      </span>

      <div className="container-x grid items-center gap-16 lg:grid-cols-2">
        {/* image collage */}
        <div className="relative mx-auto w-full max-w-[560px] pb-16 pl-6 sm:pl-10">
          <div aria-hidden className="absolute top-8 left-0 h-[78%] w-[70%] border-2 border-brand" />
          <div className="relative aspect-[4/5] w-[82%] overflow-hidden shadow-2xl">
            <Image
              src="/images/blog-details-img-1.jpg"
              alt="Technician working on a car at our studio"
              fill
              sizes="(min-width: 1024px) 460px, 80vw"
              className="object-cover transition duration-700 hover:scale-105"
            />
          </div>
          <div className="absolute right-0 bottom-0 aspect-[4/3] w-[55%] overflow-hidden border-[6px] border-white shadow-2xl">
            <Image
              src="/images/paint-protection-film.png"
              alt="3M paint protection film being applied"
              fill
              sizes="(min-width: 1024px) 300px, 55vw"
              className="object-cover transition duration-700 hover:scale-105"
            />
          </div>
          <div className="absolute top-10 right-2 bg-brand px-5 py-4 text-white shadow-xl sm:right-4">
            <span className="block font-heading text-4xl leading-none font-extrabold">10</span>
            <span className="mt-1 block font-heading text-[10px] font-extrabold tracking-[0.2em] uppercase">
              3M Car Care
              <br />
              Services
            </span>
          </div>
          <div aria-hidden className="absolute bottom-6 left-0 grid grid-cols-5 gap-2">
            {Array.from({ length: 15 }, (_, k) => (
              <span key={k} className="h-1.5 w-1.5 rounded-full bg-brand/40" />
            ))}
          </div>
        </div>

        {/* text */}
        <div>
          <p className="eyebrow">About us</p>
          <h2 className="mt-4 text-3xl leading-[1.12] font-extrabold sm:text-[44px]">
            Professional Car Care <span className="text-brand">Your Vehicle Deserves</span>
          </h2>
          <p className="mt-6 text-[17px] leading-relaxed font-medium text-ink">
            At Premium 3M Car Care Studio in {site.location}, we focus on protecting, maintaining and enhancing your vehicle with
            professional automotive care solutions.
          </p>
          <p className="mt-4 leading-relaxed text-muted">
            Whether you want to protect your new car&apos;s paint, improve its appearance, refresh the interior or enhance driving
            comfort, our trained professionals deliver careful, detail-focused workmanship — and help you choose the right solution
            for your vehicle.
          </p>

          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {features.map(({ icon: Icon, title, body }) => (
              <li
                key={title}
                className="group flex items-start gap-4 border border-line bg-white p-4 transition hover:-translate-y-0.5 hover:border-brand hover:shadow-lg"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center bg-brand/10 text-2xl text-brand transition group-hover:bg-brand group-hover:text-white">
                  <Icon />
                </span>
                <span>
                  <span className="block font-heading text-[15px] font-bold">{title}</span>
                  <span className="text-xs text-muted">{body}</span>
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap items-center gap-6">
            <Link href="/about" className="btn-primary">
              Learn More About Us <FiArrowRight />
            </Link>
            <a href={site.phoneHref} className="group flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-full border-2 border-brand text-lg text-brand transition group-hover:bg-brand group-hover:text-white">
                <FiPhoneCall />
              </span>
              <span className="leading-tight">
                <span className="block text-xs text-muted">Call us anytime</span>
                <span className="font-heading text-lg font-extrabold">{site.phone}</span>
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
