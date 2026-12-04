// Inline Markdown → HTML for the shared help content (bold, italic, code, links).
// The app renders the same strings with AttributedString(markdown:, inlineOnly…), so this
// only needs the inline subset. No dependency; input is our own JSON, output is escaped.

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const safeHref = /^(https?:|mailto:)/;

export function inlineMarkdown(source: string): string {
  // Code spans first: their content stays literal.
  const codes: string[] = [];
  let text = source.replace(/`([^`]+)`/g, (_, code: string) => {
    codes.push(`<code>${escapeHtml(code)}</code>`);
    return `\u0000${codes.length - 1}\u0000`;
  });

  text = escapeHtml(text)
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (match, label: string, href: string) =>
      safeHref.test(href) ? `<a href="${href}">${label}</a>` : match,
    )
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*\s][^*]*?)\*/g, '<em>$1</em>');

  return text.replace(/\u0000(\d+)\u0000/g, (_, i: string) => codes[Number(i)]);
}
