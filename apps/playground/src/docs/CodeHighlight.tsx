import * as React from 'react';
import styles from './CodeHighlight.module.css';

export type HighlightLanguage = 'tsx' | 'ts' | 'sh' | 'css';

type TokenKind =
  | 'plain'
  | 'comment'
  | 'keyword'
  | 'component'
  | 'tag'
  | 'attr'
  | 'string'
  | 'function'
  | 'number'
  | 'punctuation';

interface Token {
  kind: TokenKind;
  value: string;
}

const TS_KEYWORDS = new Set([
  'import',
  'export',
  'from',
  'default',
  'function',
  'const',
  'let',
  'var',
  'return',
  'type',
  'interface',
  'as',
  'if',
  'else',
  'for',
  'of',
  'in',
  'new',
  'true',
  'false',
  'null',
  'undefined',
  'void',
  'async',
  'await',
  'typeof',
  'extends',
  'implements',
  'readonly',
]);

function pushToken(tokens: Token[], kind: TokenKind, value: string) {
  if (!value) return;
  const last = tokens[tokens.length - 1];
  if (last && last.kind === kind) {
    last.value += value;
  } else {
    tokens.push({ kind, value });
  }
}

function tokenizeShell(code: string): Token[] {
  const tokens: Token[] = [];
  const lines = code.split('\n');
  lines.forEach((line, lineIdx) => {
    if (lineIdx > 0) pushToken(tokens, 'plain', '\n');
    let i = 0;
    let expectCmd = true;
    while (i < line.length) {
      const ch = line[i];
      if (/\s/.test(ch)) {
        let j = i;
        while (j < line.length && /\s/.test(line[j])) j++;
        pushToken(tokens, 'plain', line.slice(i, j));
        i = j;
        continue;
      }
      if (ch === '#') {
        pushToken(tokens, 'comment', line.slice(i));
        break;
      }
      if (ch === "'" || ch === '"') {
        const quote = ch;
        let j = i + 1;
        while (j < line.length && (line[j] !== quote || line[j - 1] === '\\')) j++;
        if (j < line.length) j++;
        pushToken(tokens, 'string', line.slice(i, j));
        i = j;
        expectCmd = false;
        continue;
      }
      let j = i;
      while (j < line.length && !/[\s'"]/.test(line[j])) j++;
      const word = line.slice(i, j);
      if (expectCmd) {
        pushToken(tokens, 'function', word);
        expectCmd = false;
      } else if (word.startsWith('-')) {
        pushToken(tokens, 'attr', word);
      } else if (/^\d+$/.test(word)) {
        pushToken(tokens, 'number', word);
      } else {
        pushToken(tokens, 'plain', word);
      }
      i = j;
    }
  });
  return tokens;
}

function tokenizeTsx(code: string): Token[] {
  const tokens: Token[] = [];
  const len = code.length;
  let i = 0;

  // Track JSX tag context so JSX text content stays plain and attributes highlight cleanly.
  type JsxMode = 'code' | 'jsxTag' | 'jsxText';
  const stack: JsxMode[] = ['code'];
  let braceDepthInTag = 0;
  let inJsxTagName = false;

  const mode = () => stack[stack.length - 1];

  const isJsxStart = (pos: number): boolean => {
    if (code[pos] !== '<') return false;
    const next = code[pos + 1];
    if (!next) return false;
    // Fragment <> or </>
    if (next === '>' || (next === '/' && code[pos + 2] === '>')) return true;
    // Closing tag </Tag
    if (next === '/' && /[A-Za-z_]/.test(code[pos + 2] ?? '')) return true;
    // Opening tag <Tag or <div — ensure previous non-space char is not an identifier/number/)
    if (!/[A-Za-z_]/.test(next)) return false;
    let p = pos - 1;
    while (p >= 0 && /\s/.test(code[p])) p--;
    if (p < 0) return true;
    const prev = code[p];
    if (/[A-Za-z0-9_$)\]]/.test(prev)) {
      // Allow after keywords like `return <Button />`
      const before = code.slice(Math.max(0, p - 12), p + 1);
      return /\b(return|default|case|yield|await|typeof)$/.test(before);
    }
    return true;
  };

  while (i < len) {
    const ch = code[i];
    const currentMode = mode();

    // Inside JSX text children (between `>` and `<` or `{`)
    if (currentMode === 'jsxText') {
      if (ch === '{') {
        pushToken(tokens, 'punctuation', '{');
        stack.push('code');
        i++;
        continue;
      }
      if (ch === '<') {
        if (code[i + 1] === '/') {
          pushToken(tokens, 'punctuation', '</');
          i += 2;
          // Pop jsxText for closing tag
          stack.pop();
          if (code[i] === '>') {
            pushToken(tokens, 'punctuation', '>');
            i++;
            continue;
          }
          // Read closing tag name (e.g. Dialog.Popup or div)
          let j = i;
          while (j < len && /[A-Za-z0-9_.-]/.test(code[j])) j++;
          const tagName = code.slice(i, j);
          pushToken(tokens, /^[A-Z]/.test(tagName) ? 'component' : 'tag', tagName);
          i = j;
          if (code[i] === '>') {
            pushToken(tokens, 'punctuation', '>');
            i++;
          }
          continue;
        }
        // Nested opening JSX tag inside jsxText
        if (isJsxStart(i)) {
          if (code[i + 1] === '>') {
            pushToken(tokens, 'punctuation', '<>');
            stack.push('jsxText');
            i += 2;
            continue;
          }
          pushToken(tokens, 'punctuation', '<');
          stack.push('jsxTag');
          inJsxTagName = true;
          i++;
          continue;
        }
      }
      let j = i;
      while (j < len && code[j] !== '<' && code[j] !== '{') j++;
      pushToken(tokens, 'plain', code.slice(i, j));
      i = j;
      continue;
    }

    // Inside JSX opening tag `<Button variant="accent" onClick={...}>`
    if (currentMode === 'jsxTag') {
      if (/\s/.test(ch)) {
        let j = i;
        while (j < len && /\s/.test(code[j])) j++;
        pushToken(tokens, 'plain', code.slice(i, j));
        i = j;
        inJsxTagName = false;
        continue;
      }
      if (ch === '/' && code[i + 1] === '>') {
        pushToken(tokens, 'punctuation', '/>');
        stack.pop();
        inJsxTagName = false;
        i += 2;
        continue;
      }
      if (ch === '>') {
        pushToken(tokens, 'punctuation', '>');
        stack[stack.length - 1] = 'jsxText';
        inJsxTagName = false;
        i++;
        continue;
      }
      if (ch === '{') {
        pushToken(tokens, 'punctuation', '{');
        stack.push('code');
        braceDepthInTag++;
        i++;
        continue;
      }
      if (ch === '"' || ch === "'") {
        const quote = ch;
        let j = i + 1;
        while (j < len && (code[j] !== quote || code[j - 1] === '\\')) j++;
        if (j < len) j++;
        pushToken(tokens, 'string', code.slice(i, j));
        i = j;
        continue;
      }
      if (ch === '=') {
        pushToken(tokens, 'punctuation', '=');
        i++;
        continue;
      }
      if (/[A-Za-z_$]/.test(ch)) {
        let j = i;
        if (inJsxTagName) {
          while (j < len && /[A-Za-z0-9_.-]/.test(code[j])) j++;
          const tagName = code.slice(i, j);
          pushToken(tokens, /^[A-Z]/.test(tagName) ? 'component' : 'tag', tagName);
          inJsxTagName = false;
        } else {
          while (j < len && /[A-Za-z0-9_-]/.test(code[j])) j++;
          pushToken(tokens, 'attr', code.slice(i, j));
        }
        i = j;
        continue;
      }
      pushToken(tokens, 'punctuation', ch);
      i++;
      continue;
    }

    // Normal TS/JS code mode
    // Whitespace
    if (/\s/.test(ch)) {
      let j = i;
      while (j < len && /\s/.test(code[j])) j++;
      pushToken(tokens, 'plain', code.slice(i, j));
      i = j;
      continue;
    }

    // Line comment
    if (ch === '/' && code[i + 1] === '/') {
      let j = i + 2;
      while (j < len && code[j] !== '\n') j++;
      pushToken(tokens, 'comment', code.slice(i, j));
      i = j;
      continue;
    }

    // Block comment
    if (ch === '/' && code[i + 1] === '*') {
      const end = code.indexOf('*/', i + 2);
      const j = end === -1 ? len : end + 2;
      pushToken(tokens, 'comment', code.slice(i, j));
      i = j;
      continue;
    }

    // Strings & template literals
    if (ch === "'" || ch === '"' || ch === '`') {
      const quote = ch;
      let j = i + 1;
      while (j < len) {
        if (code[j] === '\\') {
          j += 2;
          continue;
        }
        if (code[j] === quote) {
          j++;
          break;
        }
        j++;
      }
      pushToken(tokens, 'string', code.slice(i, j));
      i = j;
      continue;
    }

    // Braces inside JSX expressions (`{...}`)
    if (ch === '{') {
      pushToken(tokens, 'punctuation', '{');
      if (stack.length > 1) stack.push('code');
      i++;
      continue;
    }
    if (ch === '}') {
      pushToken(tokens, 'punctuation', '}');
      if (stack.length > 1) {
        stack.pop();
        if (mode() === 'jsxTag' && braceDepthInTag > 0) braceDepthInTag--;
      }
      i++;
      continue;
    }

    // JSX start inside code mode
    if (ch === '<' && isJsxStart(i)) {
      if (code[i + 1] === '>') {
        pushToken(tokens, 'punctuation', '<>');
        stack.push('jsxText');
        i += 2;
        continue;
      }
      if (code[i + 1] === '/') {
        pushToken(tokens, 'punctuation', '</');
        i += 2;
        if (code[i] === '>') {
          pushToken(tokens, 'punctuation', '>');
          i++;
          continue;
        }
        let j = i;
        while (j < len && /[A-Za-z0-9_.-]/.test(code[j])) j++;
        const tagName = code.slice(i, j);
        pushToken(tokens, /^[A-Z]/.test(tagName) ? 'component' : 'tag', tagName);
        i = j;
        if (code[i] === '>') {
          pushToken(tokens, 'punctuation', '>');
          i++;
        }
        continue;
      }
      pushToken(tokens, 'punctuation', '<');
      stack.push('jsxTag');
      inJsxTagName = true;
      i++;
      continue;
    }

    // Numbers
    if (/[0-9]/.test(ch)) {
      let j = i;
      while (j < len && /[0-9._]/.test(code[j])) j++;
      pushToken(tokens, 'number', code.slice(i, j));
      i = j;
      continue;
    }

    // Identifiers, keywords, PascalCase types/components, function calls
    if (/[A-Za-z_$]/.test(ch)) {
      let j = i;
      while (j < len && /[A-Za-z0-9_$]/.test(code[j])) j++;
      const word = code.slice(i, j);
      if (TS_KEYWORDS.has(word)) {
        pushToken(tokens, 'keyword', word);
      } else if (/^[A-Z]/.test(word)) {
        pushToken(tokens, 'component', word);
      } else if (code[j] === '(') {
        pushToken(tokens, 'function', word);
      } else {
        pushToken(tokens, 'plain', word);
      }
      i = j;
      continue;
    }

    // Multi-char operators / punctuation
    if (code.slice(i, i + 2) === '=>') {
      pushToken(tokens, 'punctuation', '=>');
      i += 2;
      continue;
    }
    if (/[()[\],;:.=!?+\-*/|&<>]/.test(ch)) {
      pushToken(tokens, 'punctuation', ch);
      i++;
      continue;
    }

    pushToken(tokens, 'plain', ch);
    i++;
  }

  return tokens;
}

export function inferLanguage(label?: string): HighlightLanguage {
  const norm = (label ?? '').toLowerCase();
  if (norm.includes('shell') || norm === 'sh' || norm === 'bash') return 'sh';
  if (norm.includes('css')) return 'css';
  return 'tsx';
}

export function CodeHighlight({
  code,
  language = 'tsx',
}: {
  code: string;
  language?: HighlightLanguage;
}) {
  const tokens = React.useMemo(
    () => (language === 'sh' ? tokenizeShell(code) : tokenizeTsx(code)),
    [code, language],
  );

  return (
    <code className={styles.code}>
      {tokens.map((tok, idx) =>
        tok.kind === 'plain' ? (
          <React.Fragment key={idx}>{tok.value}</React.Fragment>
        ) : (
          <span key={idx} className={styles[tok.kind]}>
            {tok.value}
          </span>
        ),
      )}
    </code>
  );
}
