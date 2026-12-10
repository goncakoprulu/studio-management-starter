import { request } from '../api.js';

export function listTrainers(options) {
  return request('/api/trainers', options);
}

export function getTrainerFee(trainerId, options) {
  return request(`/api/trainers/${trainerId}/fee`, options);
}

export function updateTrainerFee(trainerId, hourlyFee) {
  return request(`/api/trainers/${trainerId}/fee`, {
    method: 'PUT',
    body: { hourlyFee: Number(hourlyFee) },
  });
}
