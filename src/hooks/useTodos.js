import { useState, useEffect, useCallback } from 'react';
import { todoAPI } from '../services/api';

export const useTodos = () => {
  const [todos, setTodos] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    completed: 0,
    incomplete: 0
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadTodos = useCallback(async (filters = {}) => {
    try {
      setLoading(true);
      setError(null);
      const response = await todoAPI.getAllTodos(filters);
      setTodos(response.data || []);
    } catch (err) {
      setError(err.message);
      console.error('할일 로드 실패:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  const loadStats = useCallback(async () => {
    try {
      const response = await todoAPI.getStats();
      setStats(response.data);
    } catch (err) {
      console.error('통계 로드 실패:', err);
    }
  }, []);

  const addTodo = useCallback(async (todoData) => {
    try {
      const response = await todoAPI.createTodo(todoData);
      setTodos(prev => [response.data, ...prev]);
      await loadStats(); // 통계 업데이트
      return response;
    } catch (err) {
      throw err;
    }
  }, [loadStats]);

  const updateTodo = useCallback(async (id, todoData) => {
    try {
      const response = await todoAPI.updateTodo(id, todoData);
      setTodos(prev => prev.map(todo => 
        todo._id === id ? response.data : todo
      ));
      await loadStats(); // 통계 업데이트
      return response;
    } catch (err) {
      throw err;
    }
  }, [loadStats]);

  const toggleTodo = useCallback(async (id) => {
    try {
      const response = await todoAPI.toggleTodo(id);
      setTodos(prev => prev.map(todo => 
        todo._id === id ? response.data : todo
      ));
      await loadStats(); // 통계 업데이트
      return response;
    } catch (err) {
      throw err;
    }
  }, [loadStats]);

  const deleteTodo = useCallback(async (id) => {
    try {
      await todoAPI.deleteTodo(id);
      setTodos(prev => prev.filter(todo => todo._id !== id));
      await loadStats(); // 통계 업데이트
    } catch (err) {
      throw err;
    }
  }, [loadStats]);

  const bulkDeleteTodos = useCallback(async (ids) => {
    try {
      const deletePromises = ids.map(id => todoAPI.deleteTodo(id));
      await Promise.all(deletePromises);
      
      setTodos(prev => prev.filter(todo => !ids.includes(todo._id)));
      await loadStats(); // 통계 업데이트
    } catch (err) {
      throw err;
    }
  }, [loadStats]);

  const getFilteredTodos = useCallback((filters) => {
    let filteredTodos = [...todos];

    // 검색 필터
    if (filters.search) {
      const searchTerm = filters.search.toLowerCase();
      filteredTodos = filteredTodos.filter(todo => 
        todo.title.toLowerCase().includes(searchTerm) ||
        (todo.description && todo.description.toLowerCase().includes(searchTerm))
      );
    }

    // 우선순위 필터
    if (filters.priority) {
      filteredTodos = filteredTodos.filter(todo => 
        todo.priority === filters.priority
      );
    }

    // 상태 필터
    if (filters.status !== '') {
      const isCompleted = filters.status === 'true';
      filteredTodos = filteredTodos.filter(todo => 
        todo.completed === isCompleted
      );
    }

    return filteredTodos;
  }, [todos]);

  return {
    todos,
    stats,
    loading,
    error,
    loadTodos,
    loadStats,
    addTodo,
    updateTodo,
    toggleTodo,
    deleteTodo,
    bulkDeleteTodos,
    getFilteredTodos
  };
};
