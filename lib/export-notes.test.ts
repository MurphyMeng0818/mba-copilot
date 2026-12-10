import { test } from 'node:test';
import assert from 'node:assert/strict';
import { chatToMarkdown, notesFilename } from './export-notes.ts';

const day = new Date('2026-12-10T12:00:00Z');

test('a chat becomes questions, answers and a sources list', () => {
  const md = chatToMarkdown(
    [
      { role: 'user', content: 'What is NPV?' },
      {
        role: 'assistant',
        content: 'NPV discounts future cash flows.',
        sources: [{ text: 'x', score: 0.874, filename: 'Finance/week1.pdf', document_id: 'd1' }],
      },
    ],
    day,
  );
  assert.match(md, /^# MBA Copilot notes/);
  assert.match(md, /_Exported 2026-12-10_/);
  assert.match(md, /## Q: What is NPV\?/);
  assert.match(md, /NPV discounts future cash flows\./);
  assert.match(md, /- Finance\/week1\.pdf \(87% relevance\)/);
});

test('weak matches are flagged and answers without sources add no list', () => {
  const md = chatToMarkdown(
    [
      { role: 'assistant', content: 'Not sure.', sources: [{ text: '', score: 0.2, filename: 'a.txt', document_id: 'a' }], weakMatches: true },
      { role: 'assistant', content: 'Hi.' },
    ],
    day,
  );
  assert.match(md, /closest matches only/);
  assert.equal(md.match(/\*\*Sources\*\*/g)?.length, 1);
});

test('multi-line questions stay on one heading line; filename carries the date', () => {
  assert.match(chatToMarkdown([{ role: 'user', content: 'a\n b' }], day), /## Q: a b\n/);
  assert.equal(notesFilename(day), 'mba-copilot-notes-2026-12-10.md');
});
