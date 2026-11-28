/* eslint-disable @typescript-eslint/no-require-imports -- a plain Node script */
// Collects every English text key the app screens can pass to t().
// Usage: node scripts/i18n-keys.cjs  -> JSON array of keys on stdout.
// The test src/lib/i18n/keys.test.ts uses it to check every phrase is translated.
const ts = require("typescript");
const fs = require("fs");
const NOT_TEXT =
  /^(use client|use cache|use server)$|^[\[.#(]|^[a-z0-9-]+(:[a-z0-9-/[\]=."]+)*$|^(bg-|text-|flex|grid|mt-|h-|w-|size-|rounded|focus|inline|absolute|relative|px-|py-|p-|m-|border|shadow|font-|leading|tracking|block|hidden|sr-only|animate|transition|opacity|max-|min-|gap|space|from-|to-|via-|fixed|sticky|z-|top-|left-|right-|bottom-|inset|overflow|cursor|select|pointer|items|justify|self|order|col|row|underline|outline|ring|lg:|md:|sm:|xl:|has-|group|peer|disabled|aria-|data-|stroke|fill|tap-box|translate|xMid|sponsored|noopener|input,)/;
const SKIP_ATTR = new Set([
  "className",
  "href",
  "id",
  "key",
  "type",
  "src",
  "rel",
  "target",
  "name",
  "role",
  "autoComplete",
  "inputMode",
  "lang",
  "style",
  "moment",
  "pose",
  "layout",
  "size",
  "Icon",
  "tone",
  "kind",
  "value",
  "fill",
  "d",
  "viewBox",
  "sizes",
  "transform",
  "preserveAspectRatio",
  "method",
  "action",
  "accept",
]);
const SKIP_PROP = new Set([
  "className",
  "href",
  "kind",
  "id",
  "slug",
  "icon",
  "tone",
  "pose",
  "moment",
  "route",
  "type",
  "key",
  "url",
  "file",
  "src",
  "method",
  "cache",
  "credentials",
  "mode",
  "event",
  "box",
  "ink",
  "path",
  "sameSite",
  "plan",
  "status",
]);
const SKIP_CALL = new Set([
  "track",
  "fetch",
  "require",
  "querySelector",
  "querySelectorAll",
  "cn",
  "Error",
  "replace",
  "test",
  "match",
  "startsWith",
  "includes",
  "endsWith",
  "getItem",
  "setItem",
  "removeItem",
  "split",
  "join",
  "addEventListener",
  "removeEventListener",
  "redirect",
  "get",
  "set",
  "has",
  "delete",
  "encodeURIComponent",
  "log",
  "warn",
  "error",
  "info",
  "find",
  "findGlobal",
  "update",
  "create",
  "count",
  "assign",
  "postMessage",
  "feedback",
  "play",
  "matchMedia",
  "getElementById",
  "closest",
  "setAttribute",
  "toLocaleDateString",
  "toLocaleString",
  "NumberFormat",
  "DateTimeFormat",
  "revalidateTag",
  "cacheTag",
  "cacheLife",
  "import",
]);
const isEnglish = (s) =>
  /[A-Za-z]{2,}/.test(s) &&
  !NOT_TEXT.test(s) &&
  !s.includes("--") &&
  !/^https?:|^\/|^mailto:/.test(s) &&
  !/\.(png|svg|jpg|mp3|webp|md|ts|tsx)$/.test(s) &&
  !/^[A-Z_]+$/.test(s) &&
  !/^[a-z]+[A-Z]\w*$/.test(s);
function extract(files) {
  const keys = new Set();
  for (const file of files) {
    const src = fs.readFileSync(file, "utf8");
    const sf = ts.createSourceFile(
      file,
      src,
      ts.ScriptTarget.Latest,
      true,
      ts.ScriptKind.TSX,
    );
    const callName = (p) =>
      p.expression
        .getText()
        .split("\n")[0]
        .split(".")
        .pop()
        .replace(/\(.*$/, "");
    const skipped = (n) => {
      for (let p = n.parent; p; p = p.parent) {
        if (ts.isCallExpression(p) || ts.isNewExpression(p)) {
          const name = callName(p);
          if (name === "t" || name === "plural" || name === "fill")
            return false;
          if (SKIP_CALL.has(name)) return true;
        }
        if (ts.isJsxAttribute(p)) {
          const a = p.name.getText();
          if (
            SKIP_ATTR.has(a) ||
            a.startsWith("data-") ||
            a === "aria-labelledby" ||
            a === "aria-describedby" ||
            a === "aria-controls"
          )
            return true;
        }
        if (ts.isImportDeclaration(p) || ts.isExportDeclaration(p)) return true;
        if (ts.isPropertyAssignment(p) && SKIP_PROP.has(p.name.getText()))
          return true;
        if (ts.isCaseClause(p)) return true;
        if (
          ts.isBinaryExpression(p) &&
          ["===", "!==", "=="].includes(p.operatorToken.getText())
        )
          return true;
        if (ts.isElementAccessExpression(p) && p.argumentExpression === n)
          return true;
        if (
          ts.isLiteralTypeNode(p) ||
          ts.isTypeAliasDeclaration(p) ||
          ts.isInterfaceDeclaration(p) ||
          ts.isUnionTypeNode(p) ||
          ts.isTypeReferenceNode(p)
        )
          return true;
        if (ts.isExpressionStatement(p) && ts.isStringLiteral(p.expression))
          return true;
      }
      return false;
    };
    const visit = (n) => {
      if (ts.isJsxText(n)) {
        const s = n
          .getText()
          .replace(/\s+/g, " ")
          .trim()
          .replace(/&apos;/g, "'")
          .replace(/&quot;/g, '"')
          .replace(/&amp;/g, "&");
        if (isEnglish(s)) keys.add(s);
      } else if (
        ts.isStringLiteral(n) ||
        ts.isNoSubstitutionTemplateLiteral(n)
      ) {
        const s = n.text;
        if (isEnglish(s) && !skipped(n)) keys.add(s);
      }
      ts.forEachChild(n, visit);
    };
    visit(sf);
  }
  return [...keys].sort();
}

/** The files whose text the app screens show (tests left out). */
function appFiles(root = process.cwd()) {
  const path = require("path");
  const walk = (dir) =>
    fs
      .readdirSync(dir, { withFileTypes: true })
      .flatMap((e) =>
        e.isDirectory()
          ? walk(path.join(dir, e.name))
          : [path.join(dir, e.name)],
      );
  const r = (p) => path.join(root, p);
  return [
    ...walk(r("src/components/app")),
    r("src/components/learn/callout.tsx"),
    r("src/components/learn/note-box.tsx"),
    ...walk(r("src/lib/learn")),
    ...walk(r("src/lib/mascot")),
    r("src/app/(frontend)/join/page.tsx"),
    ...walk(r("src/app/(frontend)/learn")),
  ].filter((f) => /\.tsx?$/.test(f) && !/\.test\./.test(f));
}

module.exports = { extract, appFiles };

if (require.main === module)
  console.log(JSON.stringify(extract(appFiles()), null, 1));
