// Small looping drawings that show how each technology works.
// The animations live in globals.css and stop for visitors who prefer reduced motion.
const mint = "var(--color-mint-400)";
const faint = "rgb(255 255 255 / 0.3)";

const pulses = "M-80 90" + " h20 v-50 h20 v50 h40".repeat(10);
const sine = "M-80 70 q20 -40 40 0" + " t40 0".repeat(11);

function Shockwave() {
  return (
    <>
      <line x1="230" y1="70" x2="390" y2="70" stroke={faint} strokeWidth="14" strokeLinecap="round" />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx="120" cy="70" r="10" fill="none" stroke={mint} strokeWidth="2" vectorEffect="non-scaling-stroke" className="a-ripple" style={{ animationDelay: `${i * 1.05}s` }} />
      ))}
      <circle cx="120" cy="70" r="7" fill={mint} />
    </>
  );
}

function Laser() {
  return (
    <>
      <rect x="170" y="8" width="60" height="22" rx="6" fill={mint} />
      {[-45, 0, 45].map((dx) => (
        <line key={dx} x1="200" y1="30" x2={200 + dx} y2="112" stroke={mint} strokeWidth="2.5" strokeDasharray="6 6" className="a-dash" />
      ))}
      <line x1="110" y1="114" x2="290" y2="114" stroke={faint} strokeWidth="3" strokeLinecap="round" />
      <circle cx="200" cy="114" r="6" fill={mint} className="a-scan" />
    </>
  );
}

function Robotic() {
  const heights = [44, 56, 60, 54, 40];
  return (
    <>
      {heights.map((h, i) => (
        <rect key={i} x={146 + i * 24} y={92 - h} width="16" height={h} rx="8" fill={mint} className="a-curl" style={{ transformOrigin: "50% 100%", animationDelay: `${i * 0.18}s` }} />
      ))}
      <rect x="140" y="84" width="120" height="38" rx="14" fill="rgb(255 255 255 / 0.25)" />
    </>
  );
}

function Electro() {
  return <path d={pulses} fill="none" stroke={mint} strokeWidth="3" strokeLinejoin="round" className="a-slide" />;
}

function Ultrasound() {
  return (
    <>
      <rect x="40" y="40" width="26" height="60" rx="6" fill={mint} />
      <g transform="translate(84 0)">
        {[0, 0.8, 1.6].map((d) => (
          <path key={d} d="M0 28 Q22 70 0 112" fill="none" stroke={mint} strokeWidth="3" strokeLinecap="round" className="a-wave" style={{ animationDelay: `${d}s` }} />
        ))}
      </g>
    </>
  );
}

function Tecar() {
  return (
    <>
      <defs>
        <clipPath id="tecar-clip"><rect x="0" y="0" width="285" height="140" /></clipPath>
      </defs>
      <g clipPath="url(#tecar-clip)">
        <path d={sine} fill="none" stroke={faint} strokeWidth="3" className="a-slide" style={{ animationDuration: "3s" }} />
        <path d={sine} fill="none" stroke={mint} strokeWidth="3" className="a-slide" />
      </g>
      <circle cx="340" cy="70" r="28" fill={mint} className="a-glow" />
      <circle cx="340" cy="70" r="8" fill={mint} />
    </>
  );
}

const motifs: Record<string, () => React.JSX.Element> = {
  shockwave: Shockwave,
  laser: Laser,
  robotic: Robotic,
  electro: Electro,
  ultrasound: Ultrasound,
  tecar: Tecar,
};

export default function TechMotif({ slug }: { slug: string }) {
  const Motif = motifs[slug];
  return (
    <svg aria-hidden="true" viewBox="0 0 400 140" preserveAspectRatio="xMidYMid meet" className="tech-svg size-full">
      {Motif && <Motif />}
    </svg>
  );
}