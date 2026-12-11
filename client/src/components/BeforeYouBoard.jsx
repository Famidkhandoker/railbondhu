import { boardingTips } from '../data/content.js';

export default function BeforeYouBoard() {
  return (
    <section className="pb-20 md:pb-28">
      <div className="container-page grid gap-8 md:grid-cols-5">
        <div className="border-t border-ink pt-4 text-xs font-medium">Before you board</div>
        {boardingTips.map((t) => (
          <div key={t.title} className="border-t border-line pt-4">
            <h3 className="text-xs font-medium">{t.title}</h3>
            <p className="mt-2 text-[11px] leading-relaxed text-ink-mute">{t.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
