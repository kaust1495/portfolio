import Link from "next/link";

const figures = [
  { n: "2.5 hrs", l: "Given back per day · team of 11" },
  { n: "50+", l: "Servers consolidated onto one shape" },
  { n: "~40%", l: "Less deploy lag after automation" },
];

export function ProofBand() {
  return (
    <section className="ds-paper" id="proof">
      <div className="ds-wrap">
        <p className="ds-label">03 / The proof</p>
        <p className="ds-paper-sentence">
          The work is the argument. <em>These are the receipts.</em>
        </p>
        <div className="ds-figures">
          {figures.map((f) => (
            <div key={f.n}>
              <p className="ds-figure-dark">{f.n}</p>
              <p>{f.l}</p>
            </div>
          ))}
        </div>
        <p style={{ marginTop: 32 }}>
          <Link href="/work" className="ds-btn ds-btn--ghost">
            Read the four cases <span className="arr" aria-hidden="true">→</span>
          </Link>
        </p>
      </div>
    </section>
  );
}
