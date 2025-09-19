import React from 'react';
import { formatDate, isOverdue } from '../../utils/dateUtils';
import { getPriorityLabel, getPriorityClass } from '../../utils/priorityUtils';
import './TodoItem.css';

const TodoItem = ({ 
  todo, 
  isSelected, 
  onToggle, 
  onEdit, 
  onDelete, 
  onSelect 
}) => {
  const handleToggle = () => {
    onToggle(todo._id);
  };

  const handleEdit = () => {
    onEdit(todo._id);
  };

  const handleDelete = () => {
    onDelete(todo._id);
  };

  const handleSelect = (e) => {
    onSelect(todo._id, e.target.checked);
  };

  const dueDateClass = isOverdue(todo.dueDate) ? 'overdue' : '';
  const dueDateText = formatDate(todo.dueDate);

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''} ${isSelected ? 'selected' : ''}`}>
      <div className="todo-select-checkbox">
        <input
          type="checkbox"
          className="todo-select"
          checked={isSelected}
          onChange={handleSelect}
        />
      </div>
      
      <div 
        className={`todo-checkbox ${todo.completed ? 'checked' : ''}`}
        onClick={handleToggle}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleToggle();
          }
        }}
        aria-label={todo.completed ? '완료 취소' : '완료 처리'}
      >
        {todo.completed && <i className="fas fa-check"></i>}
      </div>
      
      <div className="todo-content">
        <div className="todo-title">{todo.title}</div>
        {todo.description && (
          <div className="todo-description">{todo.description}</div>
        )}
        
        <div className="todo-meta">
          <span className={getPriorityClass(todo.priority)}>
            {getPriorityLabel(todo.priority)}
          </span>
          {todo.dueDate && (
            <span className={`todo-due-date ${dueDateClass}`}>
              <i className="fas fa-calendar"></i>
              {dueDateText}
            </span>
          )}
        </div>
      </div>
      
      <div className="todo-actions">
        <button 
          className="btn btn-secondary" 
          onClick={handleEdit}
          aria-label="할일 편집"
        >
          <i className="fas fa-edit"></i> 편집
        </button>
        <button 
          className="btn btn-danger" 
          onClick={handleDelete}
          aria-label="할일 삭제"
        >
          <i className="fas fa-trash"></i> 삭제
        </button>
      </div>
    </div>
  );
};

export default TodoItem;
