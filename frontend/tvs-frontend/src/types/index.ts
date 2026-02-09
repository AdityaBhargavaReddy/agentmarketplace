export interface User {
  user_id: string;
  email: string;
  full_name: string;
  role: string;
  tenant_id: string | null;
  tenant_name?: string | null;
}

export interface Agent {
  agent_id: string;
  agent_name: string;
  description: string | null;
  access_type: 'PRIVATE' | 'GLOBAL';
  is_public: boolean;
  model_provider: string;
  model_name: string;
  temperature: number;
  status: string;
  created_at: string;
  updated_at: string;
  tenant_id?: string | null;
  created_by?: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface VerifyOTPRequest {
  email: string;
  otp_code: string;
}

export interface AgentCreate {
  agent_name: string;
  description?: string;
  access_type?: string;
  is_public?: boolean;
  model_provider?: string;
  model_name?: string;
  temperature?: number;
  instructions: string;
  system_message?: string;
  markdown?: boolean;
}

export interface AgentSubscribe {
  user_id: string;
  agent_id: string;
}
