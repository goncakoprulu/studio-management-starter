import { request } from '../api.js';

export function getDashboardSummary(options) {
  return request('/api/dashboard/summary', options);
}
