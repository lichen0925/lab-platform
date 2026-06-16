import { apiClient } from './client';
import type { LoginResponse, OrderPayload, OrderResponse, TestingProject } from '../types';

export const login = async (username: string, password: string) => {
  const response = await apiClient.post<LoginResponse>('/auth/login', { username, password });
  return response.data;
};

export const fetchProjects = async () => {
  const response = await apiClient.get<TestingProject[]>('/projects');
  return response.data;
};

export const fetchProject = async (id: string) => {
  const response = await apiClient.get<TestingProject>(`/projects/${id}`);
  return response.data;
};

export const submitOrder = async (payload: OrderPayload) => {
  const response = await apiClient.post<OrderResponse>('/orders', payload);
  return response.data;
};
