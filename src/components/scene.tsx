/* La brume : le mot se lève derrière la cime des arbres quand on inspire, et y redescend quand on expire. */
export function Scene({ word, high, secs, children }: { word: string; high: boolean; secs: number; children?: React.ReactNode }) {
  const t = { transitionDuration: `${secs}s` };
  return (
    <div className="scene" data-high={high} aria-hidden>
      <div className="scene-voile" style={t} />
      <div className="scene-mot"><span style={t}>{word}</span></div>
      <div className="scene-arbres" />
      {children}
    </div>
  );
}
