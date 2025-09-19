import React from 'react';
import './TodoFilters.css';

const TodoFilters = ({ filters, onFilterChange, selectedCount, onBulkDelete }) => {
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    onFilterChange({ [name]: value });
  };

  return (
    <div className="filters-container">
      <div className="filter-group">
        <input
          type="text"
          name="search"
          placeholder="할일 검색..."
          value={filters.search}
          onChange={handleInputChange}
          className="search-input"
        />
        
        <select
          name="priority"
          value={filters.priority}
          onChange={handleInputChange}
        >
          <option value="">모든 우선순위</option>
          <option value="high">높음</option>
          <option value="medium">보통</option>
          <option value="low">낮음</option>
        </select>
        
        <select
          name="status"
          value={filters.status}
          onChange={handleInputChange}
        >
          <option value="">모든 상태</option>
          <option value="false">진행 중</option>
          <option value="true">완료됨</option>
        </select>
        
        {selectedCount > 0 && (
          <button 
            className="btn btn-danger bulk-delete-btn"
            onClick={onBulkDelete}
          >
            <i className="fas fa-trash"></i> 선택 삭제 ({selectedCount})
          </button>
        )}
      </div>
    </div>
  );
};

export default TodoFilters;
