"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import { MarkdownCodeBlock } from "@/components/ai/markdown-code-block";
import { cn } from "@/utils/cn";

const mdRoot = cn(
  "space-y-4 text-[14px] leading-relaxed text-muted",
  "[&_h1]:text-xl [&_h1]:font-semibold [&_h1]:tracking-tight [&_h1]:text-foreground",
  "[&_h2]:text-lg [&_h2]:font-semibold [&_h2]:tracking-tight [&_h2]:text-foreground [&_h2]:pt-1",
  "[&_h3]:text-base [&_h3]:font-semibold [&_h3]:text-foreground",
  "[&_p]:leading-relaxed [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5",
  "[&_li]:my-1 [&_a]:text-indigo-300 [&_a]:underline-offset-2 hover:[&_a]:text-indigo-200",
  "[&_blockquote]:border-l-2 [&_blockquote]:border-indigo-400/35 [&_blockquote]:pl-4 [&_blockquote]:text-muted/95",
  "[&_hr]:my-6 [&_hr]:border-white/[0.08]",
  "[&_table]:w-full [&_table]:text-left [&_table]:text-[13px]",
  "[&_th]:border-b [&_th]:border-white/[0.08] [&_th]:px-2 [&_th]:py-2 [&_th]:font-medium [&_th]:text-foreground",
  "[&_td]:border-b [&_td]:border-white/[0.05] [&_td]:px-2 [&_td]:py-2",
);

export type MarkdownRendererProps = {
  content: string;
  className?: string;
  codeBlockVariant?: "default" | "glass";
};

export function MarkdownRenderer({
  content,
  className,
  codeBlockVariant = "default",
}: MarkdownRendererProps) {
  return (
    <div className={cn(mdRoot, className)}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          pre({ children }) {
            return <>{children}</>;
          },
          code({ className: codeClass, children, ...props }) {
            const match = /language-(\w+)/.exec(codeClass ?? "");
            const codeString = String(children).replace(/\n$/, "");
            const isBlock = match || codeString.includes("\n");

            if (isBlock && match) {
              return (
                <MarkdownCodeBlock
                  language={match[1]}
                  code={codeString}
                  variant={codeBlockVariant}
                />
              );
            }

            if (isBlock && !match && codeString.includes("\n")) {
              return (
                <MarkdownCodeBlock
                  language="tsx"
                  code={codeString}
                  variant={codeBlockVariant}
                />
              );
            }

            return (
              <code
                className="rounded-md border border-white/[0.08] bg-white/[0.06] px-1.5 py-0.5 font-mono text-[12.5px] text-foreground/95"
                {...props}
              >
                {children}
              </code>
            );
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
