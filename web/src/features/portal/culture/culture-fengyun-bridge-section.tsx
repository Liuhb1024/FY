import type { CulturePageContentModel } from "../../../lib/culture-page-content";

export function CultureFengyunBridgeSection({
  fengyunBridge,
}: {
  fengyunBridge: CulturePageContentModel["fengyunBridge"];
}) {
  return (
    <section className="culture-fengyun-bridge">
      <article className="glass-panel culture-editorial-panel">
        <p className="eyebrow">{fengyunBridge.kicker}</p>
        <h2>{fengyunBridge.headline}</h2>
        <p className="culture-editorial-body">{fengyunBridge.body}</p>
        <div className="culture-signal-band">
          {fengyunBridge.signals.map((item) => (
            <span className="filter-chip filter-chip--active" key={item}>
              {item}
            </span>
          ))}
        </div>
      </article>
    </section>
  );
}
