import { Check } from './Icons.jsx';
import { Bkash, Nagad, Rocket, Visa, Mastercard } from './Logos.jsx';
import SearchBox from './SearchBox.jsx';

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-slate-900 text-white">
      {/* put your hero photo at client/public/images/hero.png */}
      <div className="absolute inset-0 -z-10 bg-cover bg-center" style={{ backgroundImage: "url('/images/hero.png')" }} />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/60 via-black/35 to-black/65" />

      <div className="container-page pt-16 pb-12 md:pt-20 md:pb-16">
        <div className="mx-auto max-w-xl text-center">
          <h1 className="text-4xl font-medium leading-[1.08] tracking-tight md:text-5xl">
            Book your Bangladesh train seat in minutes.
          </h1>
          <p className="mx-auto mt-5 max-w-md text-[13px] leading-relaxed text-white/85">
            Compare intercity trains, see live seats in every class and pay securely. No queues at the counter.
          </p>

          <div className="mt-5 flex items-center justify-center gap-2 text-[11px] text-white/85">
            <span>Pay with</span>
            <span className="flex items-center gap-1.5">
              {[Bkash, Nagad, Rocket, Visa, Mastercard].map((L, i) => (
                <span key={i} className="grid h-5 place-items-center rounded-sm bg-white px-1.5"><L h={10} /></span>
              ))}
            </span>
          </div>
          <div className="mt-3 flex items-center justify-center gap-5 text-[11px] text-white/80">
            <span className="flex items-center gap-1.5"><Check /> No overbooking, ever</span>
            <span className="flex items-center gap-1.5"><Check /> Instant PNR on payment</span>
          </div>
        </div>

        <div className="mt-24 md:mt-44">
          <SearchBox />
        </div>
      </div>
    </section>
  );
}
