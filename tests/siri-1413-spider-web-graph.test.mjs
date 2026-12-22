import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const parentPath = 'governance/siri-jaal/SIRI-1413.md';
const parent = readFileSync(parentPath, 'utf8');
const childA = 'governance/spider-web/nodes/SIRI-1413-A-continuity-scenario-and-dependency.md';
const childB = 'governance/spider-web/nodes/SIRI-1413-B-recovery-objectives-and-readiness-review.md';

test('parent explicitly links Spider Web Child A and Child B', () => {
  assert.match(parent, /\[Child A[^\]]*\]\(\.\.\/spider-web\/nodes\/SIRI-1413-A-continuity-scenario-and-dependency\.md\)/);
  assert.match(parent, /\[Child B[^\]]*\]\(\.\.\/spider-web\/nodes\/SIRI-1413-B-recovery-objectives-and-readiness-review\.md\)/);
});

test('both child-node targets exist', () => {
  assert.equal(existsSync(childA), true, 'Child A target must exist');
  assert.equal(existsSync(childB), true, 'Child B target must exist');
});

test('both child nodes declare SIRI-1413 as their parent', () => {
  assert.match(readFileSync(childA, 'utf8'), /\*\*Parent:\*\* SIRI-1413/);
  assert.match(readFileSync(childB, 'utf8'), /\*\*Parent:\*\* SIRI-1413/);
});

test('parent navigation is unique and append-only section is present once', () => {
  assert.equal((parent.match(/## Spider Web navigation/g) ?? []).length, 1);
  assert.equal((parent.match(/\[Child A/g) ?? []).length, 1);
  assert.equal((parent.match(/\[Child B/g) ?? []).length, 1);
});
