export type View = 'login' | 'projects' | 'project-detail';

export interface Customer {
  id: string;
  username: string;
  companyName: string;
}

export interface LoginResponse {
  token: string;
  customer: Customer;
}

export interface ProjectSpec {
  id: string;
  spec_name: string;
  price_multiplier: number;
  cycle_modifier: number;
}

export interface TestingProject {
  id: string;
  category: string;
  name: string;
  base_price: number;
  cycle_days: number;
  description: string;
  specs: ProjectSpec[];
}

export interface SampleInput {
  id: string;
  sample_name: string;
  quantity: number;
  description: string;
}

export interface OrderPayload {
  customer_id: string;
  items: Array<{
    project_id: string;
    spec: string;
    price: number;
    cycle_days: number;
  }>;
  samples: Array<{
    name: string;
    quantity: number;
    description?: string;
  }>;
  attachments: string[];
}

export interface OrderResponse {
  order_id: string;
  status: 'submitted';
  created_at: string;
}
