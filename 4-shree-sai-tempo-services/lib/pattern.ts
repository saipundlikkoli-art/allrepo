import type { CSSProperties } from "react";
import type { Pattern } from "./types";

const L = "rgba(255,255,255,.09)";
export function patternStyle(p: Pattern): CSSProperties {
  switch (p) {
    case "grid": return { backgroundImage: `linear-gradient(${L} 1px,transparent 1px),linear-gradient(90deg,${L} 1px,transparent 1px)`, backgroundSize: "44px 44px" };
    case "stripes": return { backgroundImage: `repeating-linear-gradient(135deg,${L} 0 14px,transparent 14px 28px)` };
    case "dots": return { backgroundImage: "radial-gradient(rgba(255,255,255,.2) 2px,transparent 2.5px)", backgroundSize: "28px 28px" };
    case "road": return { backgroundImage: "linear-gradient(90deg,rgba(255,255,255,.35) 50%,transparent 50%)", backgroundSize: "90px 5px", backgroundRepeat: "repeat-x", backgroundPosition: "0 88%" };
    default: return { backgroundImage: `linear-gradient(${L} 2px,transparent 2px),linear-gradient(90deg,${L} 2px,transparent 2px)`, backgroundSize: "72px 30px" };
  }
}
