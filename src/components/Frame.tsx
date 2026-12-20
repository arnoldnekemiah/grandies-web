import type { ReactNode } from "react";

const files = ["a", "b", "c", "d", "e", "f", "g", "h"];
const ranks = ["8", "7", "6", "5", "4", "3", "2", "1"];

/** A frame like the edge of a chessboard: file letters along the bottom, rank
 *  numbers down the side, a light that travels round the border and brackets
 *  at the corners that open out on hover. The coordinates are decoration. */
export function Frame({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`board-frame ${className}`}>
      <div aria-hidden="true" className="frame-ranks">
        {ranks.map((r) => (
          <span key={r}>{r}</span>
        ))}
      </div>
      <div aria-hidden="true" className="frame-files">
        {files.map((f) => (
          <span key={f}>{f}</span>
        ))}
      </div>
      {(["tl", "tr", "bl", "br"] as const).map((c) => (
        <span key={c} aria-hidden="true" className="frame-corner" data-c={c} />
      ))}
      {children}
    </div>
  );
}
