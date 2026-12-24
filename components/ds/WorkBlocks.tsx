import Link from "next/link";
import { caseStudies } from "@/content/profile";

const chapterVar = ["var(--ch-1)", "var(--ch-2)", "var(--ch-3)", "var(--ch-4)"];
const onVar = ["var(--on-ch-1)", "var(--on-ch-2)", "var(--on-ch-3)", "var(--on-ch-4)"];

export function WorkBlocks() {
  return (
    <div className="ds-blocks">
      {caseStudies.map((c, i) => (
        <Link
          key={c.id}
          href={`/work/${c.id}`}
          className="ds-block"
          style={
            {
              "--ch": chapterVar[i % 4],
              "--on-ch": onVar[i % 4],
            } as React.CSSProperties
          }
        >
          <div className="ds-block-inner">
            <div className="ds-block-top">
              <span>{c.index}</span>
              <span>{c.timeframe}</span>
            </div>
            <h3 className="ds-block-title">{c.title}</h3>
            <p className="ds-block-line">{c.kicker}</p>
            <div className="ds-block-foot">
              {c.tags.slice(0, 2).map((t) => (
                <span key={t} className="ds-block-tag">
                  {t}
                </span>
              ))}
              <span className="arr" aria-hidden="true">
                →
              </span>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}
