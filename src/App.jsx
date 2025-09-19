import React from 'react';
import { AuthProvider } from './contexts/AuthContext';
import AuthForm from './components/Auth/AuthForm';
import TodoApp from './components/TodoApp';
import { useAuth } from './contexts/AuthContext';
import './App.css';

const AppContent = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="spinner"></div>
        <p>로딩 중...</p>
      </div>
    );
  }

  return user ? <TodoApp /> : <AuthForm />;
};

function App() {
  return (
    <AuthProvider>
      <div className="App">
        <AppContent />
      </div>
    </AuthProvider>
  );
}

export default App;