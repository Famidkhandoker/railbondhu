import { Lock } from './Icons.jsx';
import { Bkash, Nagad, Rocket, Visa, Mastercard, Amex } from './Logos.jsx';

const Cell = ({ children }) => <div className="grid h-24 place-items-center border-l border-line">{children}</div>;
const Label = ({ title, sub }) => (
  <div className="flex flex-col justify-center py-5 pr-4">
    <span className="text-[11px] font-medium">{title}</span>
    <span className="mt-1 text-[10px] text-ink-mute">{sub}</span>
  </div>
);

export default function Payments() {
  return (
    <section className="py-16 md:py-24">
      <div className="container-page grid gap-12 md:grid-cols-[1fr_1.35fr]">
        <div>
          <h2 className="h-section max-w-sm">Pay the way you already pay.</h2>
          <p className="mt-6 max-w-md text-[13px] leading-relaxed text-ink-mute">
            Every payment runs through SSLCommerz and is verified on our server before your seat is confirmed. No card details or PINs ever reach RailBondhu.
          </p>
          <p className="mt-6 flex items-center gap-2 text-[11px] font-medium text-brand"><Lock /> Secured by SSLCommerz</p>
        </div>

        <div className="border-t border-line">
          <div className="grid grid-cols-[1fr_1fr_1fr_1fr] border-b border-line">
            <Label title="Mobile banking" sub="Pay from your wallet" />
            <Cell><Bkash h={22} /></Cell><Cell><Nagad h={22} /></Cell><Cell><Rocket h={22} /></Cell>
          </div>
          <div className="grid grid-cols-[1fr_1fr_1fr_1fr] border-b border-line">
            <Label title="Cards" sub="Visa, Mastercard, Amex" />
            <Cell><Visa h={24} /></Cell><Cell><Mastercard h={30} /></Cell><Cell><Amex h={24} /></Cell>
          </div>
          <p className="py-4 text-[11px]"><b className="font-medium">Net banking</b> <span className="ml-2 text-ink-mute">from most Bangladeshi banks, on the same secure page.</span></p>
        </div>
      </div>
    </section>
  );
}
