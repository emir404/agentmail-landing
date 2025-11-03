"use client";

import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { okaidia } from "react-syntax-highlighter/dist/esm/styles/prism";

export default function CodeBlock({ code, language = "javascript" }) {
  return (
    <div className="rounded-xl overflow-hidden text-base md:text-lg lg:text-xl w-full">
      <SyntaxHighlighter
        language={language}
        useInlineStyles={true}
        customStyle={{
          background: "transparent",
          padding: "0rem",
        }}
        style={okaidia}
        wrapLongLines={true}
      >
        {code}
      </SyntaxHighlighter>
    </div>
  );
}
