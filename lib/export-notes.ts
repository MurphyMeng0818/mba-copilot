import type { Message } from '../app/types.ts';

/** Turn a chat into a Markdown note: questions, answers, and the sources behind each answer. */
export function chatToMarkdown(messages: Message[], date: Date = new Date()): string {
  const lines: string[] = [`# MBA Copilot notes`, '', `_Exported ${date.toISOString().slice(0, 10)}_`, ''];
  for (const msg of messages) {
    if (msg.role === 'user') {
      lines.push(`## Q: ${msg.content.trim().replace(/\s*\n\s*/g, ' ')}`, '');
      continue;
    }
    lines.push(msg.content.trim(), '');
    if (msg.sources && msg.sources.length > 0) {
      lines.push('**Sources**', '');
      if (msg.weakMatches) {
        lines.push('> No passage reached the minimum relevance: these are the closest matches only.', '');
      }
      for (const s of msg.sources) {
        lines.push(`- ${s.filename} (${Math.round(s.score * 100)}% relevance)`);
      }
      lines.push('');
    }
  }
  return lines.join('\n').trimEnd() + '\n';
}

/** A safe download name such as `mba-copilot-notes-2026-12-10.md`. */
export function notesFilename(date: Date = new Date()): string {
  return `mba-copilot-notes-${date.toISOString().slice(0, 10)}.md`;
}
