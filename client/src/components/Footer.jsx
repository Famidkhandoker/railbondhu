import { useState } from 'react';
import { Link } from 'react-router-dom';
import { footerColumns } from '../data/content.js';
import { TrainMark } from './Icons.jsx';
import { Bkash, Nagad, Rocket, Visa, Mastercard, Amex } from './Logos.jsx';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);
  const submit = (e) => { e.preventDefault(); setDone(true); setEmail(''); }; // wire to /api/subscribe later

  return (
    <footer className="border-t border-line pt-14">
      <div className="container-page">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <Link to="/" className="flex items-center gap-2 text-sm font-semibold">
              <span className="grid h-7 w-7 place-items-center rounded-md bg-brand text-white"><TrainMark /></span> RailBondhu
            </Link>
            <p className="mt-5 max-w-sm text-xs leading-relaxed text-ink-mute">Book intercity train seats across Bangladesh in a few taps. Real-time seat availability, secure payment and an instant PNR ticket.</p>
          </div>
          <div>
            <h3 className="text-xs font-medium">Eid and holiday rush alerts</h3>
            <p className="mt-1 text-[11px] text-ink-mute">One email when booking opens for the busiest travel days. Nothing else.</p>
            {done ? (
              <p className="mt-4 text-xs font-medium text-brand">You're subscribed.</p>
            ) : (
              <form onSubmit={submit} className="mt-4 flex max-w-md gap-2">
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email address" aria-label="Email address"
                  className="flex-1 rounded-md border border-line px-3 py-2.5 text-xs outline-none focus:border-brand" />
                <button className="btn-primary !py-2.5">Subscribe</button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-8 md:grid-cols-5">
          {footerColumns.map((c) => (
            <div key={c.title}>
              <h4 className="text-[10px] text-ink-mute">{c.title}</h4>
              <ul className="mt-4 space-y-3 text-xs">{c.links.map((l) => <li key={l}><a href="#" className="hover:text-brand">{l}</a></li>)}</ul>
            </div>
          ))}
          <div>
            <h4 className="text-[10px] text-ink-mute">Support</h4>
            <ul className="mt-4 space-y-3 text-xs">
              <li>RailBondhu AI · 24/7</li><li>Help centre</li><li>support@railbondhu.com</li>
              <li className="flex gap-3 text-ink-mute">{['Facebook', 'Instagram', 'YouTube'].map((s) => <a key={s} href="#" className="hover:text-ink">{s}</a>)}</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-3 border-t border-line py-5 text-[10px] text-ink-mute md:flex-row md:items-center">
          <span className="flex items-center gap-2">Payments <Bkash h={9} /> <Nagad h={9} /> <Rocket h={9} /> <Visa h={9} /> <Mastercard h={10} /> <Amex h={12} /></span>
          <span>Processed by SSLCommerz · No overbooking, ever</span>
        </div>
        <div className="flex flex-col justify-between gap-2 border-t border-line py-5 text-[10px] text-ink-mute md:flex-row">
          <span>© 2026 RailBondhu. Independent booking platform, not affiliated with Bangladesh Railway.</span>
          <span>Photos: Wikimedia Commons contributors (CC BY-SA / CC BY / CC0)</span>
        </div>
      </div>
    </footer>
  );
}
