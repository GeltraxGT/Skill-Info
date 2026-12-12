"use client";

import type { ReactNode } from "react";

/**
 * Regex-based JSX/TSX syntax highlighter.
 * Returns an array of React elements with Tailwind color classes.
 */
export function highlightJSX(code: string): ReactNode[] {
  const lines = code.split("\n");
  const result: ReactNode[] = [];

  // Token patterns for JSX/TSX:
  // 1. Single-line comments
  // 2. Block comments
  // 3. Strings (double-quoted)
  // 4. Template literals (backtick strings)
  // 5. JSX tags: opening <Tag, closing </Tag>, self-closing />
  // 6. Keywords
  // 7. Arrow functions
  // 8. Braces / parens / brackets
  // 9. Numbers
  // 10. Identifiers (prop names before =, function names)
  // 11. Punctuation
  // 12. Whitespace
  const tokenPattern =
    /(\/\/.*$)|(\/\*[^*]*\*\/)|("(?:[^"\\]|\\.)*")|(`(?:[^`\\]|\\.)*`)|(<\/?)([A-Z][A-Za-z0-9]*|[a-z][a-z0-9]*(?:-[a-z0-9]+)*)|(\/>)|(\b(?:import|export|from|function|const|let|return|useState|true|false|null|undefined|prev)\b)|(=>)|([{}()[\]])|(-?\b\d+(?:\.\d+)?\b)|([A-Za-z_$][A-Za-z0-9_$]*)(\s*=(?!=))?|([,;:.])|(\s+)/gm;

  for (let i = 0; i < lines.length; i++) {
    if (i > 0) result.push("\n");
    const line = lines[i];
    if (line.trim() === "") continue;

    let lastIndex = 0;
    let match: RegExpExecArray | null;
    tokenPattern.lastIndex = 0;

    while ((match = tokenPattern.exec(line)) !== null) {
      if (match.index > lastIndex) {
        result.push(
          <span key={`${i}-gap-${lastIndex}`}>
            {line.slice(lastIndex, match.index)}
          </span>,
        );
      }

      const [
        fullMatch,
        comment,
        blockComment,
        str,
        tmpl,
        tagPrefix,
        tagName,
        selfClose,
        keyword,
        arrow,
        brace,
        num,
        ident,
        propAssign,
        punct,
        ws,
      ] = match;

      if (comment !== undefined || blockComment !== undefined) {
        result.push(
          <span
            key={`${i}-cmt-${match.index}`}
            className="text-muted-foreground/50 italic"
          >
            {fullMatch}
          </span>,
        );
      } else if (str !== undefined) {
        result.push(
          <span key={`${i}-str-${match.index}`} className="text-syntax-string">
            {str}
          </span>,
        );
      } else if (tmpl !== undefined) {
        result.push(
          <span key={`${i}-tmpl-${match.index}`} className="text-syntax-string">
            {tmpl}
          </span>,
        );
      } else if (tagPrefix !== undefined && tagName !== undefined) {
        const isComponent = /^[A-Z]/.test(tagName);
        result.push(
          <span
            key={`${i}-tp-${match.index}`}
            className="text-muted-foreground/50"
          >
            {tagPrefix}
          </span>,
          <span
            key={`${i}-tag-${match.index}`}
            className={
              isComponent ? "text-syntax-component" : "text-syntax-tag"
            }
          >
            {tagName}
          </span>,
        );
      } else if (selfClose !== undefined) {
        result.push(
          <span
            key={`${i}-sc-${match.index}`}
            className="text-muted-foreground/50"
          >
            {selfClose}
          </span>,
        );
      } else if (keyword !== undefined) {
        result.push(
          <span key={`${i}-kw-${match.index}`} className="text-syntax-keyword">
            {keyword}
          </span>,
        );
      } else if (arrow !== undefined) {
        result.push(
          <span key={`${i}-ar-${match.index}`} className="text-syntax-keyword">
            {arrow}
          </span>,
        );
      } else if (brace !== undefined) {
        result.push(
          <span
            key={`${i}-br-${match.index}`}
            className="text-muted-foreground/50"
          >
            {brace}
          </span>,
        );
      } else if (num !== undefined) {
        result.push(
          <span key={`${i}-num-${match.index}`} className="text-syntax-number">
            {num}
          </span>,
        );
      } else if (ident !== undefined) {
        if (propAssign !== undefined) {
          result.push(
            <span
              key={`${i}-prop-${match.index}`}
              className="text-syntax-component/70"
            >
              {ident}
            </span>,
            <span
              key={`${i}-eq-${match.index}`}
              className="text-muted-foreground/40"
            >
              {propAssign}
            </span>,
          );
        } else {
          result.push(
            <span key={`${i}-id-${match.index}`} className="text-foreground/90">
              {ident}
            </span>,
          );
        }
      } else if (punct !== undefined) {
        result.push(
          <span
            key={`${i}-pn-${match.index}`}
            className="text-muted-foreground/40"
          >
            {punct}
          </span>,
        );
      } else if (ws !== undefined) {
        result.push(<span key={`${i}-ws-${match.index}`}>{ws}</span>);
      }

      lastIndex = match.index + fullMatch.length;
    }

    if (lastIndex < line.length) {
      result.push(
        <span key={`${i}-rest-${lastIndex}`}>{line.slice(lastIndex)}</span>,
      );
    }
  }

  return result;
}
