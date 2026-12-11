import { promises } from '../data/content.js';
import { Check } from './Icons.jsx';
import { Bkash, Nagad, Rocket, Visa, Mastercard } from './Logos.jsx';

function Visual({ id }) {
  const box = 'inline-flex items-center gap-3 rounded-md bg-white px-3 py-2.5 text-ink shadow-sm';
  if (id === 'overbook')
    return (
      <div className={box}>
        <span className="grid h-6 w-6 place-items-center rounded border border-line text-ink-mute">‹</span>
        <span className="grid h-6 w-6 place-items-center rounded border border-line text-ink-mute">›</span>
        <span className="grid h-6 w-6 place-items-center rounded bg-brand text-[10px] font-semibold text-white">23</span>
        <span className="leading-tight"><b className="block text-[11px]">CHA-23</b><span className="text-[9px] text-ink-mute">Held for you · 09:42</span></span>
      </div>
    );
  if (id === 'secure')
    return (
      <div className={box}>
        <Bkash h={8} /><Nagad h={8} /><Visa h={8} /><Mastercard h={10} />
        <span className="ml-1 flex items-center gap-1 text-[10px] font-medium text-brand"><Check className="h-3 w-3" /> Verified</span>
      </div>
    );
  return (
    <div className={box}>
      <span className="leading-tight"><span className="block text-[8px] text-ink-mute">PNR</span><b className="text-sm tracking-wide">K7Q2XM</b></span>
      <span className="text-[9px] leading-tight text-ink-mute">Sent by SMS<br />and email</span>
    </div>
  );
}

export default function Promises() {
  return (
    <section id="how" className="bg-brand py-20 text-white md:py-24">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 className="h-section max-w-xl">Built so the seat you pay for is the seat you get.</h2>
          <p className="text-[13px] text-white/75">Three promises behind every booking.</p>
        </div>

        <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-0">
          {promises.map((p, i) => (
            <div key={p.id} className={`md:px-8 ${i === 0 ? 'md:pl-0' : 'md:border-l md:border-white/20'} ${i === 2 ? 'md:pr-0' : ''}`}>
              <div className="flex h-14 items-start"><Visual id={p.id} /></div>
              <h3 className="mt-8 text-sm font-medium">{p.title}</h3>
              <p className="mt-3 max-w-[260px] text-xs leading-relaxed text-white/70">{p.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
