import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { test } from 'node:test';
import { API_URL, ApiError } from '../src/api.js';
import { getDashboardSummary } from '../src/services/dashboard.service.js';
import { listLessonTypes, listRooms } from '../src/services/catalog.service.js';
import { createSession, getSession, listSessions, listTodaySessions, updateSession } from '../src/services/session.service.js';
import { getTrainerFee, listTrainers, updateTrainerFee } from '../src/services/trainer.service.js';
import {
  createMember, getMember, getMemberDue, getMemberLessons, getMemberMonthlyFee, listMembers,
  updateMember, updateMemberDue, updateMemberLessons, updateMemberMonthlyFee,
} from '../src/services/member.service.js';

const sessionValues = { date: '2026-12-17', time: '19:30', lessonTypeId: '2', roomId: '3', trainerId: '4' };
const sessionBody = { date: '2026-12-17', time: '19.30', lessonTypeId: 2, roomId: 3, trainerId: 4 };

const cases = [
  ['dashboard summary', () => getDashboardSummary(), '/api/dashboard/summary'],
  ['rooms', () => listRooms(), '/api/rooms'],
  ['lesson types', () => listLessonTypes(), '/api/lesson-types'],
  ['trainers', () => listTrainers(), '/api/trainers'],
  ['trainer fee', () => getTrainerFee(2), '/api/trainers/2/fee'],
  ['trainer fee update', () => updateTrainerFee(2, '400.25'), '/api/trainers/2/fee', 'PUT', { hourlyFee: 400.25 }],
  ['today’s sessions', () => listTodaySessions(), '/api/sessions/today'],
  ['all sessions', () => listSessions({ date: '', roomId: '' }), '/api/sessions'],
  ['filtered sessions', () => listSessions({ date: '2026-12-17', roomId: 3 }), '/api/sessions?date=2026-12-17&roomId=3'],
  ['session detail', () => getSession(3), '/api/sessions/3'],
  ['session creation', () => createSession(sessionValues), '/api/sessions', 'POST', sessionBody],
  ['session update', () => updateSession(3, sessionValues), '/api/sessions/3', 'PUT', sessionBody],
  ['members', () => listMembers(), '/api/members'],
  ['member detail', () => getMember(1), '/api/members/1'],
  ['member creation', () => createMember('  Ada Yılmaz  '), '/api/members', 'POST', { name: 'Ada Yılmaz' }],
  ['member update', () => updateMember(1, '  Ada Yılmaz  '), '/api/members/1', 'PUT', { name: 'Ada Yılmaz' }],
  ['member lessons', () => getMemberLessons(1), '/api/members/1/lessons'],
  ['empty member lessons update', () => updateMemberLessons(1, []), '/api/members/1/lessons', 'PUT', { lessonTypeIds: [] }],
  ['member monthly fee', () => getMemberMonthlyFee(1), '/api/members/1/monthly-fee'],
  ['member monthly fee update', () => updateMemberMonthlyFee(1, '1200.5'), '/api/members/1/monthly-fee', 'PUT', { monthlyFee: 1200.5 }],
  ['member period due', () => getMemberDue(1, '2026-12'), '/api/members/1/dues/2026-12'],
  ['unpaid member period due update', () => updateMemberDue(1, '2026-12', { amount: '1200.5', isPaid: false }), '/api/members/1/dues/2026-12', 'PUT', { amount: 1200.5, isPaid: false }],
];

for (const [name, call, path, method = 'GET', body] of cases) {
  test(name, async ({ mock }) => {
    const transport = mock.method(globalThis, 'fetch', async () => Response.json({ id: 42 }));
    assert.deepEqual(await call(), { id: 42 });
    assert.equal(transport.mock.callCount(), 1);
    const [url, options] = transport.mock.calls[0].arguments;
    assert.equal(url, API_URL + path);
    assert.equal(options.method, method);
    assert.deepEqual(options.body === undefined ? undefined : JSON.parse(options.body), body);
  });
}

test('read signals are forwarded to the shared transport', async ({ mock }) => {
  let signal;
  mock.method(globalThis, 'fetch', async (_url, options) => {
    signal = options.signal;
    return Response.json([]);
  });
  const controller = new AbortController();
  await listMembers({ signal: controller.signal });
  assert.equal(signal.aborted, false);
  controller.abort();
  assert.equal(signal.aborted, true);
});

test('service errors preserve transport messages and validation details', async ({ mock }) => {
  mock.method(globalThis, 'fetch', async () =>
    Response.json({ title: 'Geçersiz istek', errors: { name: ['Ad zorunludur.'] } }, { status: 400 }),
  );
  await assert.rejects(createMember(''), (error) =>
    error instanceof ApiError && error.status === 400 && error.details[0] === 'Ad zorunludur.',
  );
});

test('page and hook files do not own API endpoints or make requests directly', () => {
  for (const directory of ['pages', 'hooks']) {
    const url = new URL(`../src/${directory}/`, import.meta.url);
    for (const name of readdirSync(url)) {
      const source = readFileSync(new URL(name, url), 'utf8');
      assert.doesNotMatch(source, /\/api\/|\brequest\s*\(|\bfetch\s*\(/, name);
    }
  }
});
