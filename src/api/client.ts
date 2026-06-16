import axios, { type AxiosAdapter, type AxiosResponse, type InternalAxiosRequestConfig } from 'axios';
import type { LoginResponse, OrderPayload, OrderResponse, TestingProject } from '../types';
import { projects } from '../data/projects';

const wait = (ms: number) => new Promise((resolve) => window.setTimeout(resolve, ms));

const createResponse = <T>(
  config: InternalAxiosRequestConfig,
  status: number,
  data: T,
): AxiosResponse<T> => ({
  data,
  status,
  statusText: status >= 400 ? 'Error' : 'OK',
  headers: {},
  config,
});

const readPayload = <T>(data: unknown): T => {
  if (typeof data === 'string') {
    return JSON.parse(data) as T;
  }
  return data as T;
};

const mockAdapter: AxiosAdapter = async (config) => {
  await wait(350);
  const method = config.method?.toUpperCase() ?? 'GET';
  const url = config.url ?? '';

  if (method === 'POST' && url === '/auth/login') {
    const body = readPayload<{ username: string; password: string }>(config.data);
    if (!body.username || !body.password) {
      return createResponse(config, 400, { message: '用户名和密码不能为空' });
    }

    const response: LoginResponse = {
      token: `mock-jwt-${Date.now()}`,
      customer: {
        id: `cust-${body.username}`,
        username: body.username,
        companyName: '华东联合检测客户',
      },
    };
    return createResponse(config, 200, response);
  }

  if (method === 'GET' && url === '/projects') {
    return createResponse<TestingProject[]>(config, 200, projects);
  }

  if (method === 'GET' && url.startsWith('/projects/')) {
    const id = url.replace('/projects/', '');
    const project = projects.find((item) => item.id === id);
    if (!project) {
      return createResponse(config, 404, { message: '项目不存在' });
    }
    return createResponse<TestingProject>(config, 200, project);
  }

  if (method === 'POST' && url === '/orders') {
    const payload = readPayload<OrderPayload>(config.data);
    const response: OrderResponse = {
      order_id: `ORD-${Date.now()}`,
      status: 'submitted',
      created_at: new Date().toISOString(),
    };
    console.info('Mock POST /orders payload', payload);
    return createResponse(config, 201, response);
  }

  return createResponse(config, 404, { message: 'Mock endpoint not found' });
};

export const apiClient = axios.create({
  baseURL: '/api',
  adapter: mockAdapter,
  timeout: 8000,
});
