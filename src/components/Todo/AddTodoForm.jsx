import React, { useState } from 'react';
import './AddTodoForm.css';

const AddTodoForm = ({ onAddTodo }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'medium',
    dueDate: ''
  });

  const [loading, setLoading] = useState(false);

  // 현재 시간을 기본값으로 설정
  React.useEffect(() => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    
    setFormData(prev => ({
      ...prev,
      dueDate: `${year}-${month}-${day}T${hours}:${minutes}`
    }));
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.title.trim()) {
      return;
    }

    try {
      setLoading(true);
      await onAddTodo({
        title: formData.title.trim(),
        description: formData.description.trim(),
        priority: formData.priority,
        dueDate: formData.dueDate ? new Date(formData.dueDate).toISOString() : null
      });

      // 폼 초기화
      setFormData({
        title: '',
        description: '',
        priority: 'medium',
        dueDate: ''
      });

      // 기본 시간 재설정
      const now = new Date();
      const year = now.getFullYear();
      const month = String(now.getMonth() + 1).padStart(2, '0');
      const day = String(now.getDate()).padStart(2, '0');
      const hours = String(now.getHours()).padStart(2, '0');
      const minutes = String(now.getMinutes()).padStart(2, '0');
      
      setTimeout(() => {
        setFormData(prev => ({
          ...prev,
          dueDate: `${year}-${month}-${day}T${hours}:${minutes}`
        }));
      }, 100);

    } catch (error) {
      console.error('할일 추가 실패:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    // Ctrl/Cmd + Enter로 할일 추가
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      handleSubmit(e);
    }
  };

  return (
    <div className="add-todo-container">
      <form className="add-todo-form" onSubmit={handleSubmit} onKeyDown={handleKeyDown}>
        <div className="form-row">
          <input
            type="text"
            name="title"
            placeholder="새로운 할일을 입력하세요..."
            value={formData.title}
            onChange={handleInputChange}
            required
          />
          <button type="submit" className="btn btn-primary" disabled={loading}>
            <i className="fas fa-plus"></i> 
            {loading ? '추가 중...' : '추가'}
          </button>
        </div>
        
        <div className="form-row">
          <input
            type="text"
            name="description"
            placeholder="설명 (선택사항)"
            value={formData.description}
            onChange={handleInputChange}
          />
          <select
            name="priority"
            value={formData.priority}
            onChange={handleInputChange}
          >
            <option value="low">낮음</option>
            <option value="medium">보통</option>
            <option value="high">높음</option>
          </select>
          <input
            type="datetime-local"
            name="dueDate"
            value={formData.dueDate}
            onChange={handleInputChange}
          />
        </div>
      </form>
    </div>
  );
};

export default AddTodoForm;
