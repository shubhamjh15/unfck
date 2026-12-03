/**
 * Prism, loaded lazily with its language components in dependency order.
 * Components expect a global `Prism`, so it's set before they're imported.
 */
import type PrismNS from "prismjs";

export const LANGS: { id: string; label: string }[] = [
  { id: "javascript", label: "JavaScript" },
  { id: "typescript", label: "TypeScript" },
  { id: "jsx", label: "JSX" },
  { id: "tsx", label: "TSX" },
  { id: "python", label: "Python" },
  { id: "json", label: "JSON" },
  { id: "markup", label: "HTML / XML" },
  { id: "css", label: "CSS" },
  { id: "scss", label: "SCSS" },
  { id: "bash", label: "Bash / Shell" },
  { id: "sql", label: "SQL" },
  { id: "go", label: "Go" },
  { id: "rust", label: "Rust" },
  { id: "java", label: "Java" },
  { id: "kotlin", label: "Kotlin" },
  { id: "c", label: "C" },
  { id: "cpp", label: "C++" },
  { id: "csharp", label: "C#" },
  { id: "php", label: "PHP" },
  { id: "ruby", label: "Ruby" },
  { id: "swift", label: "Swift" },
  { id: "dart", label: "Dart" },
  { id: "lua", label: "Lua" },
  { id: "yaml", label: "YAML" },
  { id: "markdown", label: "Markdown" },
  { id: "docker", label: "Dockerfile" },
  { id: "graphql", label: "GraphQL" },
  { id: "diff", label: "Diff" },
  { id: "plain", label: "Plain text" },
];

let ready: Promise<typeof PrismNS> | null = null;
export function prism() {
  ready ??= (async () => {
    const P = (await import("prismjs")).default;
    (globalThis as unknown as { Prism: typeof PrismNS }).Prism = P;
    P.manual = true;
    // dependency order matters
    await import("prismjs/components/prism-clike");
    await import("prismjs/components/prism-javascript");
    await import("prismjs/components/prism-markup");
    await import("prismjs/components/prism-css");
    await import("prismjs/components/prism-typescript");
    await import("prismjs/components/prism-jsx");
    await import("prismjs/components/prism-tsx");
    await import("prismjs/components/prism-python");
    await import("prismjs/components/prism-json");
    await import("prismjs/components/prism-scss");
    await import("prismjs/components/prism-bash");
    await import("prismjs/components/prism-sql");
    await import("prismjs/components/prism-go");
    await import("prismjs/components/prism-rust");
    await import("prismjs/components/prism-java");
    await import("prismjs/components/prism-kotlin");
    await import("prismjs/components/prism-c");
    await import("prismjs/components/prism-cpp");
    await import("prismjs/components/prism-csharp");
    await import("prismjs/components/prism-markup-templating");
    await import("prismjs/components/prism-php");
    await import("prismjs/components/prism-ruby");
    await import("prismjs/components/prism-swift");
    await import("prismjs/components/prism-dart");
    await import("prismjs/components/prism-lua");
    await import("prismjs/components/prism-yaml");
    await import("prismjs/components/prism-markdown");
    await import("prismjs/components/prism-docker");
    await import("prismjs/components/prism-graphql");
    await import("prismjs/components/prism-diff");
    return P;
  })();
  return ready;
}

export interface Tok {
  t: string;
  type: string;
}

/** Tokenize into lines of flat tokens (nested token types joined, most specific last). */
export function tokenize(P: typeof PrismNS, code: string, lang: string): Tok[][] {
  const g = lang !== "plain" ? P.languages[lang] : null;
  const lines: Tok[][] = [[]];
  const push = (text: string, type: string) => {
    const parts = text.split("\n");
    parts.forEach((p, i) => {
      if (i > 0) lines.push([]);
      if (p) lines[lines.length - 1].push({ t: p, type });
    });
  };
  const walk = (ts: (string | PrismNS.Token)[], parent: string) => {
    for (const t of ts) {
      if (typeof t === "string") push(t, parent);
      else {
        const type = [parent, t.type, ...(t.alias ? (Array.isArray(t.alias) ? t.alias : [t.alias]) : [])].filter(Boolean).join(" ");
        if (typeof t.content === "string") push(t.content, type);
        else walk(Array.isArray(t.content) ? t.content : [t.content], type);
      }
    }
  };
  if (!g) push(code, "");
  else walk(P.tokenize(code, g), "");
  return lines;
}

/** Guess the language from content. */
export function detect(code: string): string {
  const c = code.trim();
  if (!c) return "javascript";
  if (/^[{[]/.test(c)) {
    try {
      JSON.parse(c);
      return "json";
    } catch {
      /* not json */
    }
  }
  const tests: [RegExp, string][] = [
    [/^(diff --git|@@ |[+-]{3} )/m, "diff"],
    [/^FROM\s+\S+|^RUN\s|^COPY\s|^ENTRYPOINT/m, "docker"],
    [/^\s*<\?php/, "php"],
    [/^\s*<(!doctype|html|div|svg|\?xml)/i, "markup"],
    [/^\s*(def|class)\s+\w+.*:\s*$|^\s*import \w+$|^\s*from \w+ import|print\(/m, "python"],
    [/\bfn\s+\w+\s*\(|let\s+mut\b|impl\s+\w+|::\w+|println!/, "rust"],
    [/^package\s+\w+|func\s+\w+\(|:=\s/m, "go"],
    [/\b(public|private)\s+(static\s+)?(class|void|int|String)\b|System\.out/, "java"],
    [/\bfun\s+\w+\(|\bval\s+\w+\s*=/, "kotlin"],
    [/#include\s*<|std::|cout\s*<</, "cpp"],
    [/\busing\s+System|namespace\s+\w+|Console\.Write/, "csharp"],
    [/^\s*(SELECT|INSERT|UPDATE|DELETE|CREATE|WITH)\b/im, "sql"],
    [/\binterface\s+\w+|:\s*(string|number|boolean|void)\b|<\w+(\[\])?>\(|\bas\s+const\b|ReturnType<|Parameters</, "typescript"],
    [/^#!.*\b(ba|z)?sh\b|^\s*(echo|sudo|apt(-get)?|npm|npx|yarn|pnpm|cd|ls|mkdir|curl|git)\s|^\s*export\s+[A-Z_]+=/m, "bash"],
    [/^\s*[\w-]+:\s*(\S.*)?$/m, "yaml"],
    [/^#{1,6}\s|\*\*\w+\*\*|^\s*[-*]\s+\w/m, "markdown"],
    [/\binterface\s+\w+|:\s*(string|number|boolean)\b|<\w+>\(/, "typescript"],
    [/[.#][\w-]+\s*\{[^}]*:\s*[^}]*\}/, "css"],
    [/return\s*\(?\s*<\w|<\/\w+>/, "jsx"],
    [/\bend$|\bdef\s+\w+[^:]*$|puts\s/m, "ruby"],
    [/\bfunc\s+\w+\(.*\)\s*(->|\{)|\bvar\s+\w+:\s*\w+/, "swift"],
    [/\blocal\s+\w+\s*=|\bfunction\s+\w+\(.*\)\s*$|\bthen\b/m, "lua"],
  ];
  for (const [re, l] of tests) if (re.test(c)) return l;
  return "javascript";
}
