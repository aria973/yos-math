"use client";

import katex from "katex";
import { useMemo } from "react";

export function Math({
  tex,
  display = false,
  className = "",
}: {
  tex: string;
  display?: boolean;
  className?: string;
}) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(tex, {
        displayMode: display,
        throwOnError: false,
        output: "html",
      });
    } catch {
      return tex;
    }
  }, [tex, display]);

  if (display) {
    return (
      <div
        className={`my-2 text-center overflow-x-auto ${className}`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }
  return (
    <span
      className={`inline-block max-w-full overflow-x-auto align-middle ${className} scrollbar-hide`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
