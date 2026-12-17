import Image from 'next/image';
import Link from 'next/link';
import type { IconType } from 'react-icons';
import { FiArrowRight } from 'react-icons/fi';
import { TbCar, TbCertificate, TbHeartHandshake, TbSearch, TbShieldStar, TbTools, TbUsers } from 'react-icons/tb';

type Reason = { icon: IconType; title: string; body: string };

const left: Reason[] = [
  { icon: TbTools, title: 'Professional Application', body: 'Carried out using professional methods with careful preparation and application.' },
  { icon: TbCar, title: 'Complete Car Care', body: 'Paint protection, coatings, detailing, interior care and styling — all under one roof.' },
  { icon: TbSearch, title: 'Attention to Detail', body: 'Proper preparation, careful workmanship and a thorough final inspection.' },
];

const right: Reason[] = [
  { icon: TbShieldStar, title: 'Interior & Exterior Solutions', body: 'Dedicated services that maintain both the appearance and comfort of your vehicle.' },
  { icon: TbUsers, title: 'Customer-Focused Service', body: 'We understand your requirements before recommending a suitable service.' },
  { icon: TbHeartHandshake, title: 'Quality Car Care', body: 'Consistent workmanship, professional processes and quality-focused care.' },
];

function ReasonCard({ r, n, side }: { r: Reason; n: number; side: 'left' | 'right' }) {
  const Icon = r.icon;
  const isLeft = side === 'left';
  return (
    <li
      className={`group relative flex gap-5 rounded-xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-brand/70 hover:bg-white/[0.06] hover:shadow-[0_20px_50px_-20px_rgba(227,6,19,0.6)] ${
        isLeft ? 'lg:flex-row-reverse lg:text-right' : ''
      }`}
    >
      <span className="relative grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand to-brand-dark text-2xl text-white shadow-lg transition group-hover:scale-110">
        <Icon />
      </span>
      <div>
        <span className="font-heading text-xs font-extrabold tracking-[0.2em] text-brand">{String(n).padStart(2, '0')}</span>
        <h3 className="mt-1 text-lg font-bold">{r.title}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-white/60">{r.body}</p>
      </div>
      {/* connector to the centre image */}
      <span
        aria-hidden
        className={`absolute top-1/2 hidden h-px w-10 bg-gradient-to-r lg:block ${
          isLeft ? '-right-10 from-white/20 to-brand' : '-left-10 from-brand to-white/20'
        }`}
      />
    </li>
  );
}

export default function WhyChooseUs() {
  return (
    <section className="relative isolate overflow-hidden bg-night py-20 text-white lg:py-28">
      {/* background */}
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/20 blur-[140px]" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:48px_48px]" />

      <div className="container-x">
        <div className="mx-auto mb-14 max-w-4xl text-center">
          <p className="eyebrow eyebrow-center">Why choose us</p>
          <h2 className="mt-4 text-3xl leading-tight font-extrabold sm:text-[44px]">
            Why Choose Our <span className="text-brand">3M Car Care Studio</span>?
          </h2>
          <p className="mt-4 text-white/65">
            Choosing the right car care studio matters when you are investing in vehicle protection and appearance. We combine
            professional processes, trained technicians and attention to detail to deliver dependable car care.
          </p>
        </div>

        <div className="grid items-center gap-10 lg:grid-cols-[1fr_360px_1fr] lg:gap-10 xl:grid-cols-[1fr_400px_1fr]">
          {/* centre image (first on mobile) */}
          <div className="relative mx-auto aspect-square w-full max-w-[320px] lg:order-2 lg:max-w-none">
            <div aria-hidden className="absolute -inset-4 animate-[spin_30s_linear_infinite] rounded-full border-2 border-dashed border-brand/60" />
            <div aria-hidden className="absolute -inset-9 rounded-full border border-white/10" />
            <div className="relative h-full w-full overflow-hidden rounded-full border-4 border-night-3 shadow-[0_0_80px_-10px_rgba(227,6,19,0.7)]">
              <Image
                src="/images/after-img.png"
                alt="Freshly detailed black car at 3M Car Care Studio"
                fill
                sizes="(min-width: 1280px) 400px, 360px"
                className="object-cover object-[50%_60%]"
              />
              <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-night/60 to-transparent" />
            </div>
            <div className="absolute -bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-brand px-5 py-2.5 whitespace-nowrap shadow-xl">
              <TbCertificate className="text-lg" />
              <span className="font-heading text-xs font-extrabold tracking-widest uppercase">Genuine 3M Products</span>
            </div>
          </div>

          <ul className="space-y-5 lg:order-1">
            {left.map((r, i) => (
              <ReasonCard key={r.title} r={r} n={i + 1} side="left" />
            ))}
          </ul>
          <ul className="space-y-5 lg:order-3">
            {right.map((r, i) => (
              <ReasonCard key={r.title} r={r} n={i + 4} side="right" />
            ))}
          </ul>
        </div>

        <div className="mt-14 text-center">
          <Link href="/about" className="btn-outline-light">
            Discover Our Standards <FiArrowRight />
          </Link>
        </div>
      </div>
    </section>
  );
}
