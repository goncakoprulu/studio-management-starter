import { request } from '../api.js';

export function getTodaySessions(options) {
  return request('/api/sessions/getTodaySessions', options);
}

export function getSessions({ date, roomId } = {}, options) {
  const query = new URLSearchParams();
  if (date) query.set('date', date);
  if (roomId) query.set('roomId', roomId);
  const suffix = query.size ? `?${query}` : '';
  return request(`/api/sessions/getSessions${suffix}`, options);
}

export function getSessionById(id, options) {
  return request(`/api/sessions/getSessionById/${id}`, options);
}

function toSessionBody(values) {
  return {
    date: values.date,
    time: values.time.replace(':', '.'),
    lessonTypeId: Number(values.lessonTypeId),
    roomId: Number(values.roomId),
    trainerId: Number(values.trainerId),
  };
}

export function createSession(values) {
  return request('/api/sessions/createSession', { method: 'POST', body: toSessionBody(values) });
}

export function updateSession(id, values) {
  return request(`/api/sessions/updateSession/${id}`, { method: 'PUT', body: toSessionBody(values) });
}
