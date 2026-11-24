import ts from "typescript";

export interface Violation {
  line: number;
  kind: "jsx-text" | "jsx-attribute" | "jsx-expression-string";
  text: string;
}

/** Attributes whose string values are visible/spoken text. */
const TEXT_ATTRIBUTES = new Set([
  "alt",
  "title",
  "aria-label",
  "aria-description",
  "placeholder",
  "label",
]);

/**
 * Find user-visible string literals hard-coded in JSX. Every such string
 * must come from `getContent()` so the partner can edit it.
 * Allowed: whitespace, punctuation/symbol-only text (e.g. "→", "/", "©").
 */
export function findHardcodedStrings(source: string, fileName = "file.tsx"): Violation[] {
  const sf = ts.createSourceFile(fileName, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const out: Violation[] = [];
  const hasLetters = (s: string) => /\p{L}/u.test(s);
  const lineOf = (n: ts.Node) => sf.getLineAndCharacterOfPosition(n.getStart(sf)).line + 1;

  const visit = (node: ts.Node): void => {
    if (ts.isJsxText(node)) {
      const t = node.text.trim();
      if (t && hasLetters(t)) out.push({ line: lineOf(node), kind: "jsx-text", text: t });
    } else if (ts.isJsxAttribute(node) && ts.isIdentifier(node.name)) {
      const init = node.initializer;
      if (TEXT_ATTRIBUTES.has(node.name.text) && init && ts.isStringLiteral(init) && hasLetters(init.text)) {
        out.push({ line: lineOf(node), kind: "jsx-attribute", text: `${node.name.text}="${init.text}"` });
      }
    } else if (
      ts.isJsxExpression(node) &&
      node.expression &&
      (ts.isStringLiteral(node.expression) || ts.isNoSubstitutionTemplateLiteral(node.expression)) &&
      node.parent && !ts.isJsxAttribute(node.parent) &&
      hasLetters(node.expression.text)
    ) {
      out.push({ line: lineOf(node), kind: "jsx-expression-string", text: node.expression.text });
    }
    ts.forEachChild(node, visit);
  };
  visit(sf);
  return out;
}
