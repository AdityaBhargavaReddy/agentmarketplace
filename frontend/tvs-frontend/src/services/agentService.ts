import api from './api';
import { Agent, AgentCreate, AgentSubscribe } from '../types';

export const agentService = {
  async getMarketplace(): Promise<Agent[]> {
    const response = await api.get('http://localhost:8000/api/agents/marketplace');
    return response.data;
  },

  async getMyAgents(): Promise<Agent[]> {
    const response = await api.get('http://localhost:8000/api/agents/my-agents');
    return response.data;
  },

  async getAgent(agentId: string): Promise<Agent> {
    const response = await api.get(`http://localhost:8000/api/agents/${agentId}`);
    return response.data;
  },

  async createAgent(payload: AgentCreate) {
    const response = await api.post('http://localhost:8000/api/agents/', payload);
    return response.data;
  },

  async updateAgent(agentId: string, payload: Partial<AgentCreate>) {
    const response = await api.patch(`http://localhost:8000/api/agents/${agentId}`, payload);
    return response.data;
  },

  async deleteAgent(agentId: string) {
    const response = await api.delete(`http://localhost:8000/api/agents/${agentId}`);
    return response.data;
  },

  async subscribeToAgent(payload: AgentSubscribe) {
    const response = await api.post('http://localhost:8000/api/agents/subscribe', payload);
    return response.data;
  },

  async unsubscribeFromAgent(agentId: string) {
    const response = await api.delete(`http://localhost:8000/api/agents/unsubscribe/${agentId}`);
    return response.data;
  },

  async runAgent(agentId: string, message: string) {
    const response = await api.post(`http://localhost:8000/api/agents/run/${agentId}`, { message });
    return response.data;
  },
};
