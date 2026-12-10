import { request } from '../api.js';

export function listMembers(options) {
  return request('/api/members', options);
}

export function getMember(memberId, options) {
  return request(`/api/members/${memberId}`, options);
}

export function createMember(name) {
  return request('/api/members', { method: 'POST', body: { name: name.trim() } });
}

export function updateMember(memberId, name) {
  return request(`/api/members/${memberId}`, {
    method: 'PUT',
    body: { name: name.trim() },
  });
}

export function getMemberLessons(memberId, options) {
  return request(`/api/members/${memberId}/lessons`, options);
}

export function updateMemberLessons(memberId, lessonTypeIds) {
  return request(`/api/members/${memberId}/lessons`, {
    method: 'PUT',
    body: { lessonTypeIds },
  });
}

export function getMemberMonthlyFee(memberId, options) {
  return request(`/api/members/${memberId}/monthly-fee`, options);
}

export function updateMemberMonthlyFee(memberId, monthlyFee) {
  return request(`/api/members/${memberId}/monthly-fee`, {
    method: 'PUT',
    body: { monthlyFee: Number(monthlyFee) },
  });
}

export function getMemberDue(memberId, period, options) {
  return request(`/api/members/${memberId}/dues/${period}`, options);
}

export function updateMemberDue(memberId, period, { amount, isPaid }) {
  return request(`/api/members/${memberId}/dues/${period}`, {
    method: 'PUT',
    body: { amount: Number(amount), isPaid },
  });
}
