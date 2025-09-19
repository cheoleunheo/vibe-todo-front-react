import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useTodos } from '../hooks/useTodos';
import { useNotification } from '../hooks/useNotification';
import Header from './Header';
import StatsCards from './Todo/StatsCards';
import AddTodoForm from './Todo/AddTodoForm';
import TodoFilters from './Todo/TodoFilters';
import TodoList from './Todo/TodoList';
import EditTodoModal from './Todo/EditTodoModal';
import Notification from './Notification';
import './TodoApp.css';

const TodoApp = () => {
  const { user, isAuthenticated } = useAuth();
  const {
    todos,
    stats,
    loading,
    loadTodos,
    loadStats,
    addTodo,
    updateTodo,
    toggleTodo,
    deleteTodo,
    bulkDeleteTodos,
    getFilteredTodos
  } = useTodos();
  
  const { notification, hideNotification, showSuccess, showError } = useNotification();
  
  const [filters, setFilters] = useState({
    search: '',
    priority: '',
    status: ''
  });
  
  const [selectedTodos, setSelectedTodos] = useState(new Set());
  const [editingTodo, setEditingTodo] = useState(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  // 초기 데이터 로드
  useEffect(() => {
    if (isAuthenticated()) {
      loadTodos();
      loadStats();
    }
  }, [isAuthenticated, loadTodos, loadStats]);

  // 필터링된 할일 목록
  const filteredTodos = getFilteredTodos(filters);

  const handleAddTodo = async (todoData) => {
    try {
      await addTodo(todoData);
      showSuccess('할일이 추가되었습니다.');
    } catch (error) {
      showError(error.message);
    }
  };

  const handleToggleTodo = async (todoId) => {
    try {
      const response = await toggleTodo(todoId);
      const status = response.data.completed ? '완료' : '미완료';
      showSuccess(`할일이 ${status}로 변경되었습니다.`);
    } catch (error) {
      showError(error.message);
    }
  };

  const handleDeleteTodo = async (todoId) => {
    if (!window.confirm('정말로 이 할일을 삭제하시겠습니까?')) {
      return;
    }

    try {
      await deleteTodo(todoId);
      showSuccess('할일이 삭제되었습니다.');
    } catch (error) {
      showError(error.message);
    }
  };

  const handleEditTodo = (todoId) => {
    const todo = todos.find(t => t._id === todoId);
    if (todo) {
      setEditingTodo(todo);
      setIsEditModalOpen(true);
    }
  };

  const handleSaveEdit = async (todoId, todoData) => {
    try {
      await updateTodo(todoId, todoData);
      showSuccess('할일이 수정되었습니다.');
      setIsEditModalOpen(false);
      setEditingTodo(null);
    } catch (error) {
      showError(error.message);
    }
  };

  const handleCloseEditModal = () => {
    setIsEditModalOpen(false);
    setEditingTodo(null);
  };

  const handleFilterChange = (newFilters) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
  };

  const handleTodoSelect = (todoId, isSelected) => {
    setSelectedTodos(prev => {
      const newSet = new Set(prev);
      if (isSelected) {
        newSet.add(todoId);
      } else {
        newSet.delete(todoId);
      }
      return newSet;
    });
  };

  const handleBulkDelete = async () => {
    if (selectedTodos.size === 0) return;

    const count = selectedTodos.size;
    if (!window.confirm(`선택된 ${count}개의 할일을 삭제하시겠습니까?`)) {
      return;
    }

    try {
      await bulkDeleteTodos(Array.from(selectedTodos));
      setSelectedTodos(new Set());
      showSuccess(`${count}개의 할일이 삭제되었습니다.`);
    } catch (error) {
      showError(error.message);
    }
  };

  // 키보드 단축키
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Ctrl/Cmd + K: 검색 포커스
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        const searchInput = document.querySelector('input[name="search"]');
        if (searchInput) {
          searchInput.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  if (!isAuthenticated()) {
    return null;
  }

  return (
    <div className="todo-app">
      <Header />
      
      <main className="main-content">
        <StatsCards stats={stats} />
        
        <AddTodoForm onAddTodo={handleAddTodo} />
        
        <TodoFilters
          filters={filters}
          onFilterChange={handleFilterChange}
          selectedCount={selectedTodos.size}
          onBulkDelete={handleBulkDelete}
        />
        
        {loading ? (
          <div className="loading-container">
            <div className="spinner"></div>
            <p>로딩 중...</p>
          </div>
        ) : (
          <TodoList
            todos={filteredTodos}
            selectedTodos={selectedTodos}
            onToggle={handleToggleTodo}
            onEdit={handleEditTodo}
            onDelete={handleDeleteTodo}
            onSelect={handleTodoSelect}
          />
        )}
      </main>
      
      <EditTodoModal
        todo={editingTodo}
        isOpen={isEditModalOpen}
        onClose={handleCloseEditModal}
        onSave={handleSaveEdit}
      />
      
      <Notification
        message={notification.message}
        type={notification.type}
        isVisible={notification.isVisible}
        onClose={hideNotification}
      />
    </div>
  );
};

export default TodoApp;
