import test from 'node:test';
import assert from 'node:assert/strict';
import { draftPrompt, revisePrompt } from '../course-studio.mjs';

test('the teacher request is added to the draft prompt, and the material stays data', () => {
 const text = draftPrompt('Apples are fruit.', 3, 'Fruit', 'Keep it very simple.')[1].content;
 assert.match(text, /The teacher asks: Keep it very simple\./);
 assert.match(text, /MATERIAL:\nApples are fruit\./);
 assert.doesNotMatch(draftPrompt('x', 3, '')[1].content, /The teacher asks/);
});

test('long material is trimmed to the prompt budget', () => {
 const text = draftPrompt('a'.repeat(100000), 5, '')[1].content;
 assert.ok(text.length < 55000);
});

test('revise prompt limits the change to the chosen part', () => {
 const course = { title: 'T', words: [] };
 const scoped = revisePrompt(course, 'Add questions', ['questions'])[1].content;
 assert.match(scoped, /Change ONLY these parts: questions/);
 assert.match(scoped, /The teacher asks: Add questions/);
 assert.match(revisePrompt(course, 'Make it easier', [])[1].content, /Change only what the instruction needs/);
});
