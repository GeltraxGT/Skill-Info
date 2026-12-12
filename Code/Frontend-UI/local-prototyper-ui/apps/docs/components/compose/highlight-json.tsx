"use client";

import type { ReactNode } from "react";

/**
 * Regex-based JSON syntax highlighter.
 * Returns an array of React elements with Tailwind color classes.
 */
export function highlightJSON(code: string): ReactNode[] {
  const lines = code.split("\n");
  const result: ReactNode[] = [];

  // Match JSON tokens in order of precedence:
  // 1. Key string followed by colon
  // 2. String value
  // 3. Number
  // 4. Boolean / null
  // 5. Braces / brackets
  // 6. Colon / comma
  // 7. Whitespace
  const tokenPattern =
    /("(?:[^"\\]|\\.)*")\s*:|("(?:[^"\\]|\\.)*")|(-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)\b|(true|false|null)\b|([{}[\]])|([,:])|(\s+)/g;

  for (let i = 0; i < lines.length; i++) {
    if (i > 0) result.push("\n");
    const line = lines[i];

    if (line.trim() === "") continue;

    let lastIndex = 0;
    let match: RegExpExecArray | null;

    // Reset regex state for each line
    tokenPattern.lastIndex = 0;

    while ((match = tokenPattern.exec(line)) !== null) {
      // Add any unmatched text between tokens
      if (match.index > lastIndex) {
        result.push(
          <span key={`${i}-gap-${lastIndex}`}>
            {line.slice(lastIndex, match.index)}
          </span>,
        );
      }

      const [fullMatch, key, str, num, bool, brace, punct, ws] = match;

      if (key !== undefined) {
        // Key string + colon (fullMatch includes the colon and optional whitespace)
        const colonPart = fullMatch.slice(key.length);
        result.push(
          <span key={`${i}-key-${match.index}`} className="text-syntax-key">
            {key}
          </span>,
          <span
            key={`${i}-colon-${match.index}`}
            className="text-muted-foreground/40"
          >
            {colonPart}
          </span>,
        );
      } else if (str !== undefined) {
        result.push(
          <span key={`${i}-str-${match.index}`} className="text-syntax-string">
            {str}
          </span>,
        );
      } else if (num !== undefined) {
        result.push(
          <span key={`${i}-num-${match.index}`} className="text-syntax-number">
            {num}
          </span>,
        );
      } else if (bool !== undefined) {
        result.push(
          <span key={`${i}-bool-${match.index}`} className="text-syntax-number">
            {bool}
          </span>,
        );
      } else if (brace !== undefined) {
        result.push(
          <span
            key={`${i}-brace-${match.index}`}
            className="text-muted-foreground/50"
          >
            {brace}
          </span>,
        );
      } else if (punct !== undefined) {
        result.push(
          <span
            key={`${i}-punct-${match.index}`}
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

    // Add any remaining text on the line
    if (lastIndex < line.length) {
      result.push(
        <span key={`${i}-rest-${lastIndex}`}>{line.slice(lastIndex)}</span>,
      );
    }
  }

  return result;
}
