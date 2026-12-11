// Simple vector approximations. Swap with official brand SVGs in /public/images if you have them.
export const Bkash = ({ h = 16 }) => (
  <span style={{ fontSize: h, color: '#e2136e' }} className="font-bold italic leading-none tracking-tight">bKash</span>
);
export const Nagad = ({ h = 16 }) => (
  <span style={{ fontSize: h, color: '#f6921e' }} className="font-bold leading-none">নগদ</span>
);
export const Rocket = ({ h = 16 }) => (
  <span style={{ fontSize: h, color: '#8c3494' }} className="font-bold leading-none">রকেট</span>
);
export const Visa = ({ h = 16 }) => (
  <span style={{ fontSize: h, color: '#1a1f71' }} className="font-extrabold italic leading-none">VISA</span>
);
export const Mastercard = ({ h = 16 }) => (
  <svg height={h} viewBox="0 0 32 20" aria-label="Mastercard">
    <circle cx="11" cy="10" r="9" fill="#eb001b" /><circle cx="21" cy="10" r="9" fill="#f79e1b" fillOpacity=".9" />
  </svg>
);
export const Amex = ({ h = 16 }) => (
  <span style={{ fontSize: h * 0.62 }} className="inline-flex items-center rounded-sm bg-[#2e77bc] px-1.5 py-1 font-bold leading-none text-white">AMEX</span>
);
