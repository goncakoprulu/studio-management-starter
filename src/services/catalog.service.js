import { request } from '../api.js';

export function listRooms(options) {
  return request('/api/rooms', options);
}

export function listLessonTypes(options) {
  return request('/api/lesson-types', options);
}
