import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Swap } from './Icons.jsx';

const stations = [
  { en: 'Dhaka', bn: 'Kamalapur' }, { en: 'Chattogram', bn: 'চট্টগ্রাম' }, { en: 'Sylhet', bn: 'সিলেট' },
  { en: "Cox's Bazar", bn: 'কক্সবাজার' }, { en: 'Rajshahi', bn: 'রাজশাহী' },
];
const subFor = (en) => stations.find((s) => s.en === en)?.bn ?? '';
const classes = ['Any class', 'Shovan Chair', 'Snigdha', 'AC Seat', 'AC Berth'];

const toISO = (d) => d.toISOString().slice(0, 10);
const label = (iso) => new Date(iso + 'T00:00:00').toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }).replace(/,?\s/, ', ');
const weekday = (iso) => new Date(iso + 'T00:00:00').toLocaleDateString('en-GB', { weekday: 'long' });

function Field({ caption, children, className = '' }) {
  return (
    <div className={`relative flex min-w-0 flex-col justify-center px-5 py-3 ${className}`}>
      <span className="text-[10px] text-ink-mute">{caption}</span>
      {children}
    </div>
  );
}

export default function SearchBox() {
  const nav = useNavigate();
  const [tab, setTab] = useState('book');
  const [from, setFrom] = useState('Dhaka');
  const [to, setTo] = useState('Sylhet');
  const [date, setDate] = useState(toISO(new Date()));
  const [pax, setPax] = useState(1);
  const [cls, setCls] = useState('Any class');
  const [pnr, setPnr] = useState('');

  const swap = () => { setFrom(to); setTo(from); };
  const submit = (e) => {
    e.preventDefault();
    if (tab === 'find') return nav(`/my-bookings?pnr=${encodeURIComponent(pnr)}`);
    nav(`/search?${new URLSearchParams({ from, to, date, passengers: pax, class: cls })}`);
  };

  return (
    <form id="search" onSubmit={submit} className="rounded-md bg-white shadow-xl">
      <div className="flex items-center justify-between border-b border-line px-5">
        <div className="flex gap-6">
          {[['book', 'Book a seat'], ['find', 'Find my booking']].map(([k, l]) => (
            <button type="button" key={k} onClick={() => setTab(k)}
              className={`-mb-px border-b-2 py-2.5 text-[11px] font-medium ${tab === k ? 'border-ink text-ink' : 'border-transparent text-ink-mute'}`}>{l}</button>
          ))}
        </div>
        <span className="hidden text-[10px] text-ink-mute sm:block">One-way · up to 4 passengers per booking</span>
      </div>

      {tab === 'book' ? (
        <div className="grid gap-y-1 py-1 md:grid-cols-[1.25fr_auto_1.25fr_1fr_1fr_1fr_auto] md:items-stretch">
          <Field caption="From">
            <select value={from} onChange={(e) => setFrom(e.target.value)} className="-ml-1 w-full appearance-none bg-transparent text-sm font-semibold outline-none">
              {stations.map((s) => <option key={s.en}>{s.en}</option>)}
            </select>
            <span className="text-[10px] text-ink-mute">{from === 'Dhaka' ? 'Kamalapur' : subFor(from)}</span>
          </Field>

          <div className="flex items-center justify-center">
            <button type="button" onClick={swap} aria-label="Swap stations" className="grid h-8 w-8 place-items-center rounded-full border border-line text-ink-soft hover:bg-gray-50"><Swap /></button>
          </div>

          <Field caption="To">
            <select value={to} onChange={(e) => setTo(e.target.value)} className="-ml-1 w-full appearance-none bg-transparent text-sm font-semibold outline-none">
              {stations.map((s) => <option key={s.en}>{s.en}</option>)}
            </select>
            <span className="text-[10px] text-ink-mute">{subFor(to)}</span>
          </Field>

          <Field caption="Journey date" className="border-l border-line">
            <span className="text-sm font-semibold">{label(date)}</span>
            <span className="text-[10px] text-ink-mute">{weekday(date)}</span>
            <input type="date" value={date} min={toISO(new Date())} onChange={(e) => setDate(e.target.value)} aria-label="Journey date"
              className="absolute inset-0 h-full w-full cursor-pointer opacity-0" />
          </Field>

          <Field caption="Passengers" className="border-l border-line">
            <span className="text-sm font-semibold">{pax} passenger{pax > 1 ? 's' : ''}</span>
            <span className="text-[10px] text-ink-mute">Up to 4</span>
            <select value={pax} onChange={(e) => setPax(+e.target.value)} aria-label="Passengers" className="absolute inset-0 h-full w-full cursor-pointer opacity-0">
              {[1, 2, 3, 4].map((n) => <option key={n} value={n}>{n}</option>)}
            </select>
          </Field>

          <Field caption="Class" className="border-l border-line">
            <span className="text-sm font-semibold">{cls}</span>
            <span className="text-[10px] text-ink-mute">Shovan Chair to AC Berth</span>
            <select value={cls} onChange={(e) => setCls(e.target.value)} aria-label="Class" className="absolute inset-0 h-full w-full cursor-pointer opacity-0">
              {classes.map((c) => <option key={c}>{c}</option>)}
            </select>
          </Field>

          <div className="flex items-center p-2">
            <button className="btn-primary h-full w-full whitespace-nowrap px-6 py-3 md:py-0">Search trains <ArrowRight /></button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-3 p-4 sm:flex-row">
          <input value={pnr} onChange={(e) => setPnr(e.target.value.toUpperCase())} placeholder="Enter your PNR, e.g. K7Q2XM" required
            className="flex-1 rounded-md border border-line px-4 py-3 text-sm outline-none focus:border-brand" />
          <button className="btn-primary">Find booking <ArrowRight /></button>
        </div>
      )}
    </form>
  );
}
