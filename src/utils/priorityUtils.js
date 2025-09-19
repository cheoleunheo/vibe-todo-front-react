// 우선순위 유틸리티 함수들

export const getPriorityLabel = (priority) => {
  const labels = {
    low: '낮음',
    medium: '보통',
    high: '높음'
  };
  return labels[priority] || priority;
};

export const getPriorityClass = (priority) => {
  return `todo-priority ${priority}`;
};
