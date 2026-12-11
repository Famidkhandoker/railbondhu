import { Link } from 'react-router-dom';
import { ArrowRight } from './Icons.jsx';
import Img from './Img.jsx';

export default function CtaBanner() {
  return (
    <section className="pb-20 md:pb-28">
      <div className="container-page relative">
        <Img src="/images/subarna-express.png" alt="Intercity train at a Bangladesh station" className="h-80 w-full rounded-sm bg-slate-200 md:ml-auto md:h-[440px] md:w-[72%]" />
        <div className="relative z-10 -mt-24 rounded-md bg-white p-8 shadow-xl md:absolute md:left-0 md:top-12 md:mt-0 md:w-[42%] md:max-w-md">
          <p className="text-[10px] text-ink-mute">Book your next trip</p>
          <h2 className="mt-3 text-4xl font-medium leading-[1.1] tracking-tight">Skip the queue at the counter.</h2>
          <p className="mt-5 text-xs leading-relaxed text-ink-mute">See live seats in every class, pay through SSLCommerz and get your PNR in minutes.</p>
          <div className="mt-6 flex items-center gap-5">
            <a href="#search" className="btn-primary">Search trains <ArrowRight /></a>
            <Link to="/ai" className="flex items-center gap-1 text-xs font-medium">Ask RailBondhu AI <ArrowRight className="h-3 w-3" /></Link>
          </div>
          <p className="mt-8 text-sm"><b className="font-semibold">From ৳695</b> <span className="ml-2 text-[10px] text-ink-mute">Shovan Chair, Dhaka → Cox's Bazar</span></p>
        </div>
      </div>
    </section>
  );
}
