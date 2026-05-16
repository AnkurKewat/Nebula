"use client";

import { useMemo, type CSSProperties } from "react";
import { PrismAsyncLight as SyntaxHighlighter } from "react-syntax-highlighter";
import bash from "react-syntax-highlighter/dist/esm/languages/prism/bash";
import css from "react-syntax-highlighter/dist/esm/languages/prism/css";
import javascript from "react-syntax-highlighter/dist/esm/languages/prism/javascript";
import json from "react-syntax-highlighter/dist/esm/languages/prism/json";
import jsx from "react-syntax-highlighter/dist/esm/languages/prism/jsx";
import markdown from "react-syntax-highlighter/dist/esm/languages/prism/markdown";
import tsx from "react-syntax-highlighter/dist/esm/languages/prism/tsx";
import typescript from "react-syntax-highlighter/dist/esm/languages/prism/typescript";
import { coldarkDark } from "react-syntax-highlighter/dist/esm/styles/prism";

let registered = false;

function ensureLanguagesRegistered() {
  if (registered) return;
  SyntaxHighlighter.registerLanguage("jsx", jsx);
  SyntaxHighlighter.registerLanguage("tsx", tsx);
  SyntaxHighlighter.registerLanguage("typescript", typescript);
  SyntaxHighlighter.registerLanguage("ts", typescript);
  SyntaxHighlighter.registerLanguage("javascript", javascript);
  SyntaxHighlighter.registerLanguage("js", javascript);
  SyntaxHighlighter.registerLanguage("bash", bash);
  SyntaxHighlighter.registerLanguage("sh", bash);
  SyntaxHighlighter.registerLanguage("shell", bash);
  SyntaxHighlighter.registerLanguage("json", json);
  SyntaxHighlighter.registerLanguage("css", css);
  SyntaxHighlighter.registerLanguage("md", markdown);
  SyntaxHighlighter.registerLanguage("markdown", markdown);
  registered = true;
}

const CODE_WRAP_DEFAULT: CSSProperties = {
  margin: 0,
  borderRadius: "12px",
  padding: "1rem 1.1rem",
  fontSize: "13px",
  lineHeight: 1.55,
  background: "rgba(15, 23, 42, 0.78)",
};

/** Softer “glass” block that matches workspace canvas (avoids flat black slabs). */
const CODE_WRAP_GLASS: CSSProperties = {
  margin: 0,
  marginTop: "0.5rem",
  marginBottom: "0.5rem",
  borderRadius: "12px",
  padding: "1rem 1.1rem",
  fontSize: "13px",
  lineHeight: 1.55,
  background: "color-mix(in oklab, rgb(15 23 42) 42%, rgba(255,255,255,0.06))",
  border: "1px solid rgba(255,255,255,0.1)",
  boxShadow: "inset 0 1px 0 rgba(255,255,255,0.06), 0 8px 28px rgba(2,6,23,0.28)",
};

export type MarkdownCodeBlockProps = {
  language: string;
  code: string;
  /** `glass` aligns with chat / dashboard surfaces instead of a heavy black panel. */
  variant?: "default" | "glass";
};

export function MarkdownCodeBlock({
  language,
  code,
  variant = "default",
}: MarkdownCodeBlockProps) {
  ensureLanguagesRegistered();

  const lang = useMemo(() => {
    const normalized = language.toLowerCase().replace(/^language-/, "");
    const supported = new Set([
      "tsx",
      "ts",
      "typescript",
      "jsx",
      "js",
      "javascript",
      "json",
      "css",
      "bash",
      "sh",
      "shell",
      "md",
      "markdown",
    ]);
    if (supported.has(normalized)) return normalized === "ts" ? "typescript" : normalized;
    if (normalized === "text" || normalized === "") return "typescript";
    return "typescript";
  }, [language]);

  const wrapStyle = variant === "glass" ? CODE_WRAP_GLASS : CODE_WRAP_DEFAULT;

  return (
    <SyntaxHighlighter
      language={lang}
      style={coldarkDark}
      showLineNumbers={code.split("\n").length > 6}
      wrapLines
      customStyle={wrapStyle}
      codeTagProps={{
        className: "font-mono text-[12.5px] tracking-tight",
      }}
    >
      {code.replace(/\n$/, "")}
    </SyntaxHighlighter>
  );
}
