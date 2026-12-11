import { Link } from 'react-router-dom';
import { popularRoutes } from '../data/content.js';
import { ArrowRight } from './Icons.jsx';
import Img from './Img.jsx';

function RouteCard({ r, className = '', big }) {
  return (
    <Link to={`/search?from=Dhaka&to=${encodeURIComponent(r.to)}`} className={`group relative block overflow-hidden rounded-md bg-slate-800 ${className}`}>
      <Img src={r.image} alt={`Dhaka to ${r.to}`} className="absolute inset-0 h-full w-full transition duration-500 group-hover:scale-[1.03]" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-5 text-white">
        <h3 className={`${big ? 'text-3xl' : 'text-xl'} font-medium tracking-tight`}>Dhaka → {r.to}</h3>
        <p className="mt-1 text-[10px] text-white/70">{r.bn}</p>
        <p className="mt-1 text-[11px] text-white/80">{r.meta}</p>
      </div>
    </Link>
  );
}

export default function PopularRoutes() {
  const [big, wide, s1, s2] = popularRoutes;
  return (
    <section id="routes" className="py-20 md:py-24">
      <div className="container-page">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-[10px] font-medium text-brand">POPULAR ROUTES</p>
            <h2 className="h-section mt-3 max-w-md">Where are you heading today?</h2>
          </div>
          <Link to="/routes" className="flex items-center gap-1 text-xs font-medium text-brand">All routes <ArrowRight className="h-3 w-3" /></Link>
        </div>

        <div className="mt-12 grid gap-4 md:h-[520px] md:grid-cols-2 md:grid-rows-2">
          <RouteCard r={big} big className="h-72 md:row-span-2 md:h-auto" />
          <RouteCard r={wide} className="h-56 md:h-auto" />
          <div className="grid gap-4 sm:grid-cols-2">
            <RouteCard r={s1} className="h-56 md:h-auto" />
            <RouteCard r={s2} className="h-56 md:h-auto" />
          </div>
        </div>
      </div>
    </section>
  );
}
