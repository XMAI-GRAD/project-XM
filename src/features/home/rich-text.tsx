import type { ReactNode } from "react";

const mark = /\{([a-z0-9-]+):([^}]*)\}/g;

/** One line: `{b:word}` becomes bold; any other mark fails the build (prerender). */
function atoms(line: string, n: number): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of line.matchAll(mark)) {
    const [whole, name, letters] = m;
    if (m.index > last) out.push(line.slice(last, m.index));
    if (name !== "b") throw new Error(`unknown text mark "{${name}:…}"`);
    out.push(<strong key={`${n}:${m.index}`}>{letters}</strong>);
    last = m.index + whole.length;
  }
  if (last < line.length) out.push(line.slice(last));
  return out;
}

/**
 * Text from data/home.yaml with its marks: `{b:word}` sets a word in bold, and a line
 * break breaks the line.
 */
export function RichText({ text }: { text: string }) {
  return (
    <>
      {text.split("\n").flatMap((line, n, lines) => {
        const drawn = atoms(line, n);
        return n < lines.length - 1 ? [...drawn, <br key={`br${n}`} />] : drawn;
      })}
    </>
  );
}
