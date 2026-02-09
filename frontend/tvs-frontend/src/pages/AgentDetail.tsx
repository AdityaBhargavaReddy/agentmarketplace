import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { agentService } from '../services/agentService';
import { useAuth } from '../contexts/AuthContext';
import { Agent } from '../types';
import { ArrowLeft, Loader2, CheckCircle, XCircle, Sparkles } from 'lucide-react';

export default function AgentDetail() {
  const { agentId } = useParams<{ agentId: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [agent, setAgent] = useState<Agent | null>(null);
  const [loading, setLoading] = useState(true);
  const [subscribing, setSubscribing] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    if (agentId) {
      loadAgent();
    }
  }, [agentId]);

  const loadAgent = async () => {
    try {
      setLoading(true);
      // Get from marketplace and check if already subscribed
      const [marketplaceAgents, myAgents] = await Promise.all([
        agentService.getMarketplace(),
        agentService.getMyAgents().catch(() => []),
      ]);
      
      const found = marketplaceAgents.find((a) => a.agent_id === agentId);
      if (found) {
        setAgent(found);
        // Check if already subscribed
        const isSubscribed = myAgents.some((a) => a.agent_id === agentId);
        setSubscribed(isSubscribed);
      }
    } catch (error) {
      console.error('Failed to load agent:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubscribe = async () => {
    if (!agentId || !user) return;

    try {
      setSubscribing(true);
      await agentService.subscribeToAgent({
        user_id: user.user_id,
        agent_id: agentId,
      });
      setSubscribed(true);
      // Reload to update the agent list
      loadAgent();
    } catch (error: any) {
      alert(error.response?.data?.detail || 'Failed to subscribe');
    } finally {
      setSubscribing(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary-600" />
      </div>
    );
  }

  if (!agent) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <XCircle className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">Agent not found</p>
          <Link to="/marketplace" className="text-primary-600 hover:underline mt-4 inline-block">
            Back to Marketplace
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button
          onClick={() => navigate('/marketplace')}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Marketplace
        </button>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
          <div className="flex items-start justify-between mb-6">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <Sparkles className="w-8 h-8 text-primary-600" />
                <h1 className="text-3xl font-bold text-gray-900">{agent.agent_name}</h1>
              </div>
              <p className="text-gray-600 mt-2">{agent.description || 'No description'}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 mb-6">
            <div>
              <label className="text-sm font-medium text-gray-500">Access Type</label>
              <p className="mt-1 text-gray-900">{agent.access_type}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">Model</label>
              <p className="mt-1 text-gray-900">{agent.model_name}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">Provider</label>
              <p className="mt-1 text-gray-900">{agent.model_provider}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">Temperature</label>
              <p className="mt-1 text-gray-900">{agent.temperature}</p>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-6">
            <button
              onClick={handleSubscribe}
              disabled={subscribing || subscribed}
              className="w-full bg-primary-600 text-white py-3 rounded-lg font-medium hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {subscribing ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Subscribing...
                </>
              ) : subscribed ? (
                <>
                  <CheckCircle className="w-5 h-5" />
                  Subscribed
                </>
              ) : (
                'Subscribe to Agent'
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
