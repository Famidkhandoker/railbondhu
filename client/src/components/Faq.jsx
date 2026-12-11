import { useState } from 'react';
import { Link } from 'react-router-dom';
import { faqs } from '../data/content.js';
import { ArrowRight, Minus, Plus } from './Icons.jsx';

export default function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="border-t border-line py-20 md:py-28">
      <div className="container-page grid gap-12 md:grid-cols-[1fr_1.9fr]">
        <div>
          <p className="text-[10px] font-medium text-brand">HELP CENTRE</p>
          <h2 className="h-section mt-3 max-w-xs">Frequently asked questions</h2>
          <p className="mt-6 max-w-[260px] text-[13px] leading-relaxed text-ink-mute">Can't find an answer? Your booking details and PNR are always in My bookings.</p>
          <Link to="/my-bookings" className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-brand">Go to My bookings <ArrowRight className="h-3 w-3" /></Link>
        </div>

        <div>
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className="border-b border-line first:border-t-0">
                <button onClick={() => setOpen(isOpen ? -1 : i)} aria-expanded={isOpen}
                  className="flex w-full items-center justify-between py-5 text-left text-xs font-medium">
                  {f.q} {isOpen ? <Minus /> : <Plus />}
                </button>
                {isOpen && <p className="-mt-1 mb-5 max-w-xl text-xs leading-relaxed text-ink-mute">{f.a}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
