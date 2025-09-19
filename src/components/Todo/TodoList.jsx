import React from 'react';
import TodoItem from './TodoItem';
import './TodoList.css';

const TodoList = ({ 
  todos, 
  selectedTodos, 
  onToggle, 
  onEdit, 
  onDelete, 
  onSelect 
}) => {
  if (todos.length === 0) {
    return (
      <div className="todos-container">
        <div className="empty-state">
          <i className="fas fa-clipboard-list"></i>
          <h3>할일이 없습니다</h3>
          <p>새로운 할일을 추가해보세요!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="todos-container">
      <div className="todos-list">
        {todos.map(todo => (
          <TodoItem
            key={todo._id}
            todo={todo}
            isSelected={selectedTodos.has(todo._id)}
            onToggle={onToggle}
            onEdit={onEdit}
            onDelete={onDelete}
            onSelect={onSelect}
          />
        ))}
      </div>
    </div>
  );
};

export default TodoList;
