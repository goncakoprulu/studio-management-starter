import { request } from '../api.js';

export function getRooms(options) {
  return request('/api/rooms/getRooms', options);
}

export function getLessonTypes(options) {
  return request('/api/lesson-types/getLessonTypes', options);
}
