// HTML Escaping & Safe Markdown Sanitization Utilities (XSS Prevention)
import DOMPurify from 'dompurify';

export function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function renderSafeMarkdown(rawText) {
  const escaped = escapeHtml(rawText || '');
  const html = escaped
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/`([^`]+)`/g, '<code class="px-1 py-0.5 rounded bg-surface-container-highest text-primary font-mono text-xs">$1</code>')
    .replace(/^[•*-]\s+(.*?)$/gm, '<li class="ml-4 list-disc">$1</li>')
    .replace(/\n/g, '<br/>');

  return DOMPurify.sanitize(html, {
    ALLOWED_TAGS: ['strong', 'em', 'code', 'li', 'ul', 'br', 'p'],
    ALLOWED_ATTR: ['class']
  });
}
