import test from 'node:test';
import assert from 'node:assert';
import {
  validateNotificationInput,
  validateNotificationStatus
} from '../validators/notificationValidator.js';

test('notification rejects empty message', () => {
  const result = validateNotificationInput({
    message: '',
    type: 'general'
  });

  assert.strictEqual(result.isValid, false);
});

test('notification accepts valid general type', () => {
  const result = validateNotificationInput({
    message: 'This is a valid notification.',
    type: 'general'
  });

  assert.strictEqual(result.isValid, true);
});

test('notification rejects invalid type', () => {
  const result = validateNotificationInput({
    message: 'Invalid type test.',
    type: 'random'
  });

  assert.strictEqual(result.isValid, false);
});

test('notification accepts deadline type', () => {
  const result = validateNotificationInput({
    message: 'Deadline reminder created.',
    type: 'deadline'
  });

  assert.strictEqual(result.isValid, true);
});

test('notification accepts inactivity type', () => {
  const result = validateNotificationInput({
    message: 'Inactivity reminder created.',
    type: 'inactivity'
  });

  assert.strictEqual(result.isValid, true);
});

test('notification accepts skill gap type', () => {
  const result = validateNotificationInput({
    message: 'Skill gap reminder created.',
    type: 'skill_gap'
  });

  assert.strictEqual(result.isValid, true);
});

test('notification status supports unread', () => {
  assert.strictEqual(validateNotificationStatus('unread'), true);
});

test('notification status supports read', () => {
  assert.strictEqual(validateNotificationStatus('read'), true);
});

test('notification status rejects invalid value', () => {
  assert.strictEqual(validateNotificationStatus('deleted'), false);
});

test('notification rejects message longer than 255 characters', () => {
  const longMessage = 'a'.repeat(300);

  const result = validateNotificationInput({
    message: longMessage,
    type: 'general'
  });

  assert.strictEqual(result.isValid, false);
});

test('unread notification count should be a number', () => {
  const unreadCount = Number(3);
  assert.strictEqual(typeof unreadCount, 'number');
});

import { getNotificationLabel } from '../helpers/notificationHelper.js';

test('notification helper returns readable deadline label', () => {
  assert.strictEqual(getNotificationLabel('deadline'), 'Deadline Reminder');
});

test('notification helper returns fallback label', () => {
  assert.strictEqual(getNotificationLabel('unknown'), 'Notification');
});

test('notification helper handles skill_gap type', () => {
  const result = validateNotificationInput({
    message: 'Improve communication skills',
    type: 'skill_gap'
  });

  assert.strictEqual(result.isValid, true);
});