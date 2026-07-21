"use client";

import { Math } from "./Math";

// Renders text containing \( ... \) (inline) and \[ ... \] (display) as KaTeX.
export function RichText({ text }: { text: string }) {
  const re = /\\\[([\s\S]*?)\\\]|\\\(([\s\S]*?)\\\)/g;
  const nodes: React.ReactNode[] = [];
  let last = 0;
  let m: RegExpExecArray | null;
  let key = 0;
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) {
      nodes.push(<span key={key++}>{text.slice(last, m.index)}</span>);
    }
    if (m[1] !== undefined) {
      nodes.push(<Math key={key++} tex={m[1]} display />);
    } else {
      nodes.push(<Math key={key++} tex={m[2]} />);
    }
    last = re.lastIndex;
  }
  if (last < text.length) {
    nodes.push(<span key={key++}>{text.slice(last)}</span>);
  }
  return <>{nodes}</>;
}
