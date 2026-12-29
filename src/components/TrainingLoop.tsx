/** Figure 5: how practice, judgment and model updates relate. Drawn twice, wide and tall, so its text stays readable. */
type Box = { x: number; y: number; w: number; h: number; title: string; lines: string[] };

function Node({ x, y, w, h, title, lines }: Box) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} className="loop-box" />
      <text x={x + 20} y={y + 38} className="loop-title">{title}</text>
      {lines.map((l, i) => <text key={l} x={x + 20} y={y + 66 + i * 21} className="loop-text">{l}</text>)}
    </g>
  );
}
/** A straight run of points ending in an open arrowhead. */
function Arrow({ d, red }: { d: [number, number][]; red?: boolean }) {
  const [a, b] = d.slice(-2), t = Math.atan2(b[1] - a[1], b[0] - a[0]), wing = (s: number) => `${b[0] - 11 * Math.cos(t + s)} ${b[1] - 11 * Math.sin(t + s)}`;
  return <path className={red ? 'loop-line loop-red' : 'loop-line'} d={`M${d.map((p) => p.join(' ')).join('L')}M${wing(0.42)}L${b.join(' ')}L${wing(-0.42)}`} />;
}
const Label = ({ x, y, end, mid, children }: { x: number; y: number; end?: boolean; mid?: boolean; children: string }) => (
  <text x={x} y={y} textAnchor={end ? 'end' : mid ? 'middle' : 'start'} className="loop-label">{children}</text>
);

const text = {
  env: { title: 'Environment', lines: ['The task, its documents,', 'tools and constraints'] },
  model: { title: 'Model', lines: ['Open weights, running', 'where you choose'] },
  judge: { title: 'Evaluation', lines: ['Checks written with the', 'people who know the work'] },
  update: { title: 'Update', lines: ['Weights shift toward what', 'earned the reward'] },
};

export function TrainingLoop() {
  const desc = 'The model acts inside the environment and sees what happens. The finished attempt goes to an evaluation written with your experts, which gives it a reward. The reward drives an update to the model’s weights, and the improved model tries again. Separately, the model is measured on held-out tasks before it is deployed.';
  return (
    <figure data-page className="loop">
      <svg viewBox="0 0 1240 452" className="loop-wide" role="img" aria-label={desc}>
        <Node x={210} y={1} w={250} h={118} {...text.env} />
        <Node x={690} y={1} w={250} h={118} {...text.model} />
        <Node x={210} y={281} w={250} h={118} {...text.judge} />
        <Node x={690} y={281} w={250} h={118} {...text.update} />
        <Arrow d={[[460, 40], [690, 40]]} /><Label x={575} y={28} mid>What it sees</Label>
        <Arrow d={[[690, 82], [460, 82]]} /><Label x={575} y={105} mid>What it does</Label>
        <Arrow d={[[335, 119], [335, 281]]} /><Label x={351} y={205}>Finished attempt</Label>
        <Arrow d={[[460, 340], [690, 340]]} /><Label x={575} y={328} mid>Reward</Label>
        <Arrow d={[[815, 281], [815, 119]]} /><Label x={831} y={205}>New weights</Label>
        <Arrow red d={[[0, 340], [210, 340]]} /><Label x={0} y={328}>Your experts’ judgment</Label>
        <Arrow d={[[940, 60], [1090, 60]]} />
        <text x={1106} y={48} className="loop-title loop-small">Held-out tasks</text>
        <text x={1106} y={74} className="loop-text">Measured on work</text>
        <text x={1106} y={95} className="loop-text">it never trained on</text>
      </svg>
      <svg viewBox="0 0 350 714" className="loop-tall" role="img" aria-label={desc}>
        <Node x={1} y={1} w={262} h={112} {...text.model} />
        <Node x={1} y={201} w={262} h={112} {...text.env} />
        <Node x={1} y={401} w={262} h={112} {...text.judge} />
        <Node x={1} y={601} w={262} h={112} {...text.update} />
        <Arrow d={[[40, 113], [40, 201]]} /><Label x={52} y={150}>Acts</Label>
        <Arrow d={[[150, 201], [150, 113]]} /><Label x={162} y={174}>Sees</Label>
        <Arrow d={[[40, 313], [40, 401]]} /><Label x={52} y={362}>Finished attempt</Label>
        <Arrow d={[[40, 513], [40, 601]]} /><Label x={52} y={562}>Reward</Label>
        <Arrow d={[[263, 657], [312, 657], [312, 57], [263, 57]]} />
        <text transform="translate(330 357) rotate(90)" textAnchor="middle" className="loop-label">New weights</text>
        <Arrow red d={[[222, 552], [222, 513]]} /><Label x={222} y={574} mid>Your experts</Label>
      </svg>
      <div className="loop-note" aria-hidden="true"><strong>Held-out tasks</strong><p>Before release, the model is measured on work it never trained on.</p></div>
      <figcaption>Fig. 5. One round of practice</figcaption>
    </figure>
  );
}
