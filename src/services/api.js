import axios from 'axios';
import { toast } from 'react-toastify';
import { analytics } from '../lib/analytics';
import { isValidClerkKey } from '../lib/clerk';
import { supabase } from '../lib/supabase';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';
const IS_DEMO_MODE = !isValidClerkKey();

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: { 'Content-Type': 'application/json' },
    timeout: 15000,
});

let getAuthToken = null;

export const setAuthTokenGetter = (getter) => {
    getAuthToken = getter;
};

api.interceptors.request.use(
    async (config) => {
        let tokenAttached = false;

        if (getAuthToken) {
            try {
                const token = await getAuthToken();
                if (token) {
                    config.headers.Authorization = `Bearer ${token}`;
                    tokenAttached = true;
                }
            } catch (error) {
                console.error('Error getting auth token:', error);
            }
        }

        const isBrowser = typeof window !== 'undefined';
        if (isBrowser && process.env.NODE_ENV !== 'production' && config.url?.startsWith('/')) {
            console.debug('[API] Request auth status:', {
                method: config.method?.toUpperCase(),
                url: config.url,
                tokenGetterConfigured: Boolean(getAuthToken),
                tokenAttached,
            });
        }

        return config;
    },
    (error) => Promise.reject(error)
);

api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (!error.response) {
            toast.error('Network error. Please check your connection.');
            return Promise.reject(error);
        }

        const status = error.response?.status;
        const message = error.response?.data?.message || error.response?.data?.error;

        if (process.env.NODE_ENV !== 'production') {
            console.error('[API] Response error:', {
                status,
                url: error.config?.url,
                method: error.config?.method?.toUpperCase(),
                message,
            });
        }

        switch (status) {
            case 401:
                // Don't auto-redirect — ProtectedRoute + Clerk handle actual session expiry.
                // Auto-redirecting caused false positives when the token getter wasn't
                // attached yet on first render (race condition on page load).
                toast.error('Session expired. Please sign in again.');
                break;
            case 403:
                toast.error('You don\'t have permission to do that.');
                break;
            case 404:
                toast.error(message || 'Resource not found.');
                break;
            case 422:
                toast.error(message || 'Invalid data provided.');
                break;
            case 500:
                toast.error('Server error. Please try again later.');
                break;
            case 503:
                toast.error(message || 'Service temporarily unavailable. Please try again shortly.');
                break;
            default:
                if (status >= 400) {
                    toast.error(message || 'Something went wrong.');
                }
        }

        return Promise.reject(error);
    }
);

export const opportunityService = {
    getAll: async () => {
        if (IS_DEMO_MODE) {
            const { data, error } = await supabase
                .from('opportunities')
                .select()
                .eq('user_id', 'demo_user_001');
            if (error) throw error;
            return data;
        }
        const response = await api.get('/opportunities');
        return response.data;
    },

    getById: async (id) => {
        if (IS_DEMO_MODE) {
            const { data, error } = await supabase
                .from('opportunities')
                .select()
                .eq('id', id);
            if (error) throw error;
            return data[0] || null;
        }
        const response = await api.get(`/opportunities/${id}`);
        return response.data;
    },

    create: async (data) => {
        if (IS_DEMO_MODE) {
            const newData = {
                ...data,
                user_id: 'demo_user_001',
                created_at: new Date().toISOString(),
                updated_at: new Date().toISOString(),
            };
            const { data: result, error } = await supabase
                .from('opportunities')
                .insert([newData]);
            if (error) throw error;
            toast.success('Opportunity added! (Demo mode)');
            analytics.opportunityCreated(data.category);
            return result[0];
        }
        const response = await api.post('/opportunities', data);
        analytics.opportunityCreated(data.category);
        return response.data;
    },

    update: async (id, data, oldStatus = null) => {
        if (IS_DEMO_MODE) {
            const updateData = {
                ...data,
                updated_at: new Date().toISOString(),
            };
            const { data: result, error } = await supabase
                .from('opportunities')
                .update(updateData)
                .eq('id', id);
            if (error) throw error;
            toast.success('Opportunity updated! (Demo mode)');
            if (data.status && oldStatus && data.status !== oldStatus) {
                analytics.opportunityUpdated(data.category, oldStatus, data.status);
            }
            return result[0];
        }
        const response = await api.patch(`/opportunities/${id}`, data);
        if (data.status && oldStatus && data.status !== oldStatus) {
            analytics.opportunityUpdated(response.data.category, oldStatus, data.status);
        }
        return response.data;
    },

    delete: async (id, category = null) => {
        if (IS_DEMO_MODE) {
            const { error } = await supabase
                .from('opportunities')
                .delete()
                .eq('id', id);
            if (error) throw error;
            toast.success('Opportunity deleted! (Demo mode)');
            if (category) {
                analytics.opportunityDeleted(category);
            }
            return { success: true };
        }
        const response = await api.delete(`/opportunities/${id}`);
        if (category) {
            analytics.opportunityDeleted(category);
        }
        return response.data;
    }
};

export const analyticsService = {
    getAnalytics: async () => {
        if (IS_DEMO_MODE) {
            // Generate demo analytics from mock data
            const { data: opportunities } = await supabase
                .from('opportunities')
                .select()
                .eq('user_id', 'demo_user_001');

            const statuses = {
                applied: 0,
                shortlisted: 0,
                selected: 0,
                rejected: 0,
                wishlist: 0,
            };

            const categories = {
                internship: 0,
                hackathon: 0,
            };

            opportunities?.forEach(opp => {
                statuses[opp.status] = (statuses[opp.status] || 0) + 1;
                categories[opp.category] = (categories[opp.category] || 0) + 1;
            });

            return {
                totalOpportunities: opportunities?.length || 0,
                statuses,
                categories,
                upcomingDeadlines: opportunities?.filter(o => new Date(o.deadline) > new Date())?.length || 0,
            };
        }
        const response = await api.get('/analytics');
        return response.data;
    }
};

export const documentService = {
    getAll: async () => {
        const response = await api.get('/documents');
        return response.data;
    },

    getById: async (id) => {
        const response = await api.get(`/documents/${id}`);
        return response.data;
    },

    create: async (data) => {
        const response = await api.post('/documents', data);
        return response.data;
    },

    upload: async (file, metadata) => {
        const formData = new FormData();
        formData.append('file', file);
        formData.append('name', metadata.name);
        formData.append('type', metadata.type);
        if (metadata.version) formData.append('version', metadata.version);
        if (metadata.notes) formData.append('notes', metadata.notes);

        const response = await api.post('/documents/upload', formData, {
            headers: { 'Content-Type': undefined },
            timeout: 60000 // 60 seconds for file uploads
        });
        return response.data;
    },

    update: async (id, data) => {
        const response = await api.patch(`/documents/${id}`, data);
        return response.data;
    },

    delete: async (id) => {
        const response = await api.delete(`/documents/${id}`);
        return response.data;
    },

    assign: async (documentId, opportunityId) => {
        const response = await api.post(`/documents/${documentId}/assign`, {
            opportunity_id: opportunityId
        });
        return response.data;
    },

    unassign: async (documentId, opportunityId) => {
        const response = await api.delete(`/documents/${documentId}/unassign/${opportunityId}`);
        return response.data;
    },

    getByOpportunity: async (opportunityId) => {
        const response = await api.get(`/documents/by-opportunity/${opportunityId}`);
        return response.data;
    }
};

export const healthCheck = async () => {
    const response = await api.get('/health');
    return response.data;
};

// =============================================================================
// HACKATHON TEAM COLLABORATION SERVICE
// =============================================================================

export const hackathonService = {
    // Team management
    getTeam: async (opportunityId) => {
        const response = await api.get(`/hackathons/${opportunityId}/team`);
        return response.data;
    },

    createTeam: async (opportunityId, data) => {
        const response = await api.post(`/hackathons/${opportunityId}/team`, data);
        return response.data;
    },

    updateTeam: async (opportunityId, data) => {
        const response = await api.put(`/hackathons/${opportunityId}/team`, data);
        return response.data;
    },

    // Team members
    addMember: async (opportunityId, data) => {
        const response = await api.post(`/hackathons/${opportunityId}/team/members`, data);
        return response.data;
    },

    updateMember: async (opportunityId, memberId, data) => {
        const response = await api.put(`/hackathons/${opportunityId}/team/members/${memberId}`, data);
        return response.data;
    },

    removeMember: async (opportunityId, memberId) => {
        const response = await api.delete(`/hackathons/${opportunityId}/team/members/${memberId}`);
        return response.data;
    },

    // Ideas
    getIdeas: async (opportunityId) => {
        const response = await api.get(`/hackathons/${opportunityId}/ideas`);
        return response.data;
    },

    createIdea: async (opportunityId, data) => {
        const response = await api.post(`/hackathons/${opportunityId}/ideas`, data);
        return response.data;
    },

    updateIdea: async (opportunityId, ideaId, data) => {
        const response = await api.put(`/hackathons/${opportunityId}/ideas/${ideaId}`, data);
        return response.data;
    },

    deleteIdea: async (opportunityId, ideaId) => {
        const response = await api.delete(`/hackathons/${opportunityId}/ideas/${ideaId}`);
        return response.data;
    },

    voteIdea: async (opportunityId, ideaId) => {
        const response = await api.post(`/hackathons/${opportunityId}/ideas/${ideaId}/vote`);
        return response.data;
    },

    // Tasks
    getTasks: async (opportunityId) => {
        const response = await api.get(`/hackathons/${opportunityId}/tasks`);
        return response.data;
    },

    createTask: async (opportunityId, data) => {
        const response = await api.post(`/hackathons/${opportunityId}/tasks`, data);
        return response.data;
    },

    updateTask: async (opportunityId, taskId, data) => {
        const response = await api.put(`/hackathons/${opportunityId}/tasks/${taskId}`, data);
        return response.data;
    },

    deleteTask: async (opportunityId, taskId) => {
        const response = await api.delete(`/hackathons/${opportunityId}/tasks/${taskId}`);
        return response.data;
    },

    // Checklist
    getChecklist: async (opportunityId) => {
        const response = await api.get(`/hackathons/${opportunityId}/checklist`);
        return response.data;
    },

    addChecklistItem: async (opportunityId, data) => {
        const response = await api.post(`/hackathons/${opportunityId}/checklist`, data);
        return response.data;
    },

    updateChecklistItem: async (opportunityId, itemId, data) => {
        const response = await api.put(`/hackathons/${opportunityId}/checklist/${itemId}`, data);
        return response.data;
    },

    deleteChecklistItem: async (opportunityId, itemId) => {
        const response = await api.delete(`/hackathons/${opportunityId}/checklist/${itemId}`);
        return response.data;
    }
};

export default api;
