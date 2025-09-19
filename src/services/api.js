// API 기본 설정
const API_BASE_URL = 'http://localhost:5000/api';

// 토큰 관리
export const tokenManager = {
  getToken: () => localStorage.getItem('token'),
  setToken: (token) => localStorage.setItem('token', token),
  removeToken: () => localStorage.removeItem('token'),
  isAuthenticated: () => !!localStorage.getItem('token')
};

// API 클라이언트
class ApiClient {
  static async request(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    const token = tokenManager.getToken();

    const defaultOptions = {
      headers: {
        'Content-Type': 'application/json',
        ...(token && { 'Authorization': `Bearer ${token}` })
      }
    };

    const config = {
      ...defaultOptions,
      ...options,
      headers: {
        ...defaultOptions.headers,
        ...options.headers
      }
    };

    try {
      const response = await fetch(url, config);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'API 요청 실패');
      }

      return data;
    } catch (error) {
      console.error('API 요청 오류:', error);
      // 네트워크 에러인 경우 더 구체적인 메시지 제공
      if (error.name === 'TypeError' && error.message.includes('fetch')) {
        throw new Error('서버에 연결할 수 없습니다. 서버가 실행 중인지 확인해주세요.');
      }
      throw error;
    }
  }

  static async get(endpoint) {
    return this.request(endpoint, { method: 'GET' });
  }

  static async post(endpoint, data) {
    return this.request(endpoint, {
      method: 'POST',
      body: JSON.stringify(data)
    });
  }

  static async put(endpoint, data) {
    return this.request(endpoint, {
      method: 'PUT',
      body: JSON.stringify(data)
    });
  }

  static async patch(endpoint, data) {
    return this.request(endpoint, {
      method: 'PATCH',
      body: JSON.stringify(data)
    });
  }

  static async delete(endpoint) {
    return this.request(endpoint, { method: 'DELETE' });
  }
}

// 인증 API
export const authAPI = {
  register: (userData) => ApiClient.post('/auth/register', userData),
  login: (credentials) => ApiClient.post('/auth/login', credentials),
  getCurrentUser: () => ApiClient.get('/auth/me')
};

// 할일 API
export const todoAPI = {
  getAllTodos: (filters = {}) => {
    const queryParams = new URLSearchParams();
    
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== '' && value !== null && value !== undefined) {
        queryParams.append(key, value);
      }
    });

    const endpoint = queryParams.toString() 
      ? `/todos?${queryParams.toString()}`
      : '/todos';
      
    return ApiClient.get(endpoint);
  },

  getTodoById: (id) => ApiClient.get(`/todos/${id}`),
  createTodo: (todoData) => ApiClient.post('/todos', todoData),
  updateTodo: (id, todoData) => ApiClient.put(`/todos/${id}`, todoData),
  toggleTodo: (id) => ApiClient.patch(`/todos/${id}/toggle`),
  deleteTodo: (id) => ApiClient.delete(`/todos/${id}`),
  getStats: () => ApiClient.get('/todos/stats/summary'),
  getDueSoon: () => ApiClient.get('/todos/due-soon')
};

export default ApiClient;
