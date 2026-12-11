import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { fallbackDepartures } from '../data/content.js';
import { ArrowRight, Chevron } from './Icons.jsx';
import Img from './Img.jsx';

const dateLabel = () =>
  new Date().toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }).replace(/,?\s/, ', ');

function Seats({ d }) {
  if (d.status === 'soldout') return <span className="text-xs text-ink-mute">· Sold out</span>;
  const low = d.status === 'low';
  return (
    <span className={`flex items-center gap-1.5 text-xs ${low ? 'text-warn' : 'text-ink-soft'}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${low ? 'bg-warn' : 'bg-brand'}`} />
      {low ? `${d.seatsLeft} left` : `${d.seatsLeft} seats`}
    </span>
  );
}

export default function Departures() {
  const [rows, setRows] = useState(fallbackDepartures);
  const [tab, setTab] = useState('All');

  useEffect(() => {
    fetch('/api/departures?station=Kamalapur')
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => d.departures?.length && setRows(d.departures))
      .catch(() => {}); // keep fallback data when API is offline
  }, []);

  const tabs = useMemo(() => {
    const counts = rows.reduce((a, r) => ({ ...a, [r.to]: (a[r.to] || 0) + 1 }), {});
    const order = ['Chattogram', "Cox's Bazar", 'Sylhet', 'Rajshahi'];
    return [['All', rows.length], ...order.filter((o) => counts[o]).map((o) => [o, counts[o]])];
  }, [rows]);

  const visible = tab === 'All' ? rows : rows.filter((r) => r.to === tab);

  return (
    <section className="border-t border-line py-20 md:py-24">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-6 md:flex-row">
          <h2 className="h-section">Kamalapur, right now.</h2>
          <p className="max-w-sm text-[13px] leading-relaxed text-ink-mute md:pt-3">
            Most intercity trains from Dhaka leave from Kamalapur Railway Station. See what is departing today, then pick your seat.
          </p>
        </div>

        <div className="mt-14 grid gap-12 md:grid-cols-[0.95fr_1.05fr]">
          <figure>
            <Img src="/images/kamalapur-station.png" alt="Kamalapur Railway Station, Dhaka" className="aspect-[4/5] w-full rounded-sm bg-slate-200" />
            <figcaption className="mt-3 text-[11px] leading-relaxed">
              <span className="font-medium">Kamalapur Railway Station, Dhaka</span><br />
              <span className="text-ink-mute">কমলাপুর রেলওয়ে স্টেশন</span><br />
              <span className="text-ink-mute">Opened in 1969, designed by Daniel Dunham and Robert Boughey.</span>
            </figcaption>
          </figure>

          <div>
            <h3 className="text-sm font-medium">Departures from Kamalapur</h3>
            <div className="mt-2 flex items-center justify-between text-[11px] text-ink-mute">
              <span className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-brand" /> {dateLabel()} · updated just now</span>
              <Link to="/timetable" className="flex items-center gap-1 font-medium text-brand">Full timetable <ArrowRight className="h-3 w-3" /></Link>
            </div>

            <div className="mt-6 flex gap-5 overflow-x-auto border-b border-line text-xs" role="tablist">
              {tabs.map(([name, n]) => (
                <button key={name} role="tab" aria-selected={tab === name} onClick={() => setTab(name)}
                  className={`-mb-px whitespace-nowrap border-b-2 pb-2 ${tab === name ? 'border-ink font-medium text-ink' : 'border-transparent text-ink-mute'}`}>
                  {name} <sup className="text-[9px]">{n}</sup>
                </button>
              ))}
            </div>

            <ul>
              {visible.map((d) => {
                const out = d.status === 'soldout';
                return (
                  <li key={d.id} className="border-b border-line">
                    <Link to={`/search?from=Dhaka&to=${encodeURIComponent(d.to)}`}
                      className={`flex items-center py-4 transition hover:bg-gray-50 ${out ? 'opacity-60' : ''}`}>
                      <span className="w-20 text-xl font-medium tabular-nums tracking-tight">{d.time}</span>
                      <span className="flex-1 leading-tight">
                        <span className="block text-[13px] font-medium">{d.train}</span>
                        <span className="text-[11px] text-ink-mute">to {d.to}</span>
                      </span>
                      <Seats d={d} />
                      <Chevron className="ml-4 h-4 w-4 text-ink-mute/60" />
                    </Link>
                  </li>
                );
              })}
            </ul>
            <p className="mt-5 text-[11px] text-ink-mute">Sample schedule for layout. Times and seats come from the live trips API.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
