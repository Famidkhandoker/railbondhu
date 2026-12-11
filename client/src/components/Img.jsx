import { useState } from 'react';

// Shows a dark placeholder if the photo is not in /public/images yet.
export default function Img({ src, alt = '', className = '' }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <div className={`bg-gradient-to-br from-slate-700 to-slate-900 ${className}`} role="img" aria-label={alt} />;
  return <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} className={`object-cover ${className}`} />;
}
