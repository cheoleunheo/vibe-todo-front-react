import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import './AuthForm.css';

const AuthForm = () => {
  const [activeTab, setActiveTab] = useState('login');
  const [loading, setLoading] = useState(false);
  const { login, register } = useAuth();

  // 로그인 폼 상태
  const [loginData, setLoginData] = useState({
    email: '',
    password: ''
  });

  // 회원가입 폼 상태
  const [registerData, setRegisterData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const [errors, setErrors] = useState({});

  const validateForm = (data, type) => {
    const newErrors = {};

    if (type === 'login') {
      if (!data.email.trim()) newErrors.email = '이메일을 입력해주세요.';
      if (!data.password) newErrors.password = '비밀번호를 입력해주세요.';
    } else {
      if (!data.username.trim()) {
        newErrors.username = '사용자명을 입력해주세요.';
      } else if (data.username.length < 3) {
        newErrors.username = '사용자명은 최소 3자 이상이어야 합니다.';
      } else if (data.username.length > 20) {
        newErrors.username = '사용자명은 최대 20자까지 가능합니다.';
      }

      if (!data.email.trim()) {
        newErrors.email = '이메일을 입력해주세요.';
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
        newErrors.email = '올바른 이메일 형식이 아닙니다.';
      }

      if (!data.password) {
        newErrors.password = '비밀번호를 입력해주세요.';
      } else if (data.password.length < 6) {
        newErrors.password = '비밀번호는 최소 6자 이상이어야 합니다.';
      }

      if (!data.confirmPassword) {
        newErrors.confirmPassword = '비밀번호 확인을 입력해주세요.';
      } else if (data.password !== data.confirmPassword) {
        newErrors.confirmPassword = '비밀번호가 일치하지 않습니다.';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    
    if (!validateForm(loginData, 'login')) return;

    try {
      setLoading(true);
      await login(loginData);
      // 성공 시 폼 초기화
      setLoginData({ email: '', password: '' });
    } catch (error) {
      // 백엔드에서 보낸 에러 코드에 따라 다른 메시지 표시
      let errorMessage = error.message;
      
      if (error.message.includes('USER_NOT_FOUND') || error.message.includes('존재하지 않는 사용자')) {
        errorMessage = '존재하지 않는 사용자입니다. 회원가입을 먼저 진행해주세요.';
      } else if (error.message.includes('INVALID_PASSWORD') || error.message.includes('비밀번호가 올바르지 않습니다')) {
        errorMessage = '비밀번호가 올바르지 않습니다. 다시 확인해주세요.';
      } else if (error.message.includes('이메일과 비밀번호를 입력해주세요')) {
        errorMessage = '이메일과 비밀번호를 모두 입력해주세요.';
      }
      
      setErrors({ login: errorMessage });
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    
    if (!validateForm(registerData, 'register')) return;

    try {
      setLoading(true);
      await register({
        username: registerData.username,
        email: registerData.email,
        password: registerData.password
      });
      // 성공 시 폼 초기화
      setRegisterData({
        username: '',
        email: '',
        password: '',
        confirmPassword: ''
      });
    } catch (error) {
      setErrors({ register: error.message });
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e, type) => {
    const { name, value } = e.target;
    
    if (type === 'login') {
      setLoginData(prev => ({ ...prev, [name]: value }));
    } else {
      setRegisterData(prev => ({ ...prev, [name]: value }));
    }

    // 입력 시 해당 필드의 에러 제거
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h1><i className="fas fa-tasks"></i> 할일 관리</h1>
          <p>간편하게 할일을 관리하세요</p>
        </div>
        
        <div className="auth-tabs">
          <button 
            className={`tab-btn ${activeTab === 'login' ? 'active' : ''}`}
            onClick={() => setActiveTab('login')}
          >
            로그인
          </button>
          <button 
            className={`tab-btn ${activeTab === 'register' ? 'active' : ''}`}
            onClick={() => setActiveTab('register')}
          >
            회원가입
          </button>
        </div>

        {/* 로그인 폼 */}
        {activeTab === 'login' && (
          <form className="auth-form" onSubmit={handleLogin}>
            {errors.login && (
              <div className="error-message">
                {errors.login}
                {errors.login.includes('존재하지 않는 사용자') && (
                  <div style={{ marginTop: '8px' }}>
                    <button 
                      type="button" 
                      className="link-button"
                      onClick={() => setActiveTab('register')}
                      style={{ 
                        background: 'none', 
                        border: 'none', 
                        color: '#646cff', 
                        textDecoration: 'underline', 
                        cursor: 'pointer',
                        fontSize: '14px'
                      }}
                    >
                      회원가입하러 가기 →
                    </button>
                  </div>
                )}
              </div>
            )}
            
            <div className="form-group">
              <label htmlFor="login-email">이메일</label>
              <input
                type="email"
                id="login-email"
                name="email"
                value={loginData.email}
                onChange={(e) => handleInputChange(e, 'login')}
                required
              />
              {errors.email && <span className="field-error">{errors.email}</span>}
            </div>
            
            <div className="form-group">
              <label htmlFor="login-password">비밀번호</label>
              <input
                type="password"
                id="login-password"
                name="password"
                value={loginData.password}
                onChange={(e) => handleInputChange(e, 'login')}
                required
              />
              {errors.password && <span className="field-error">{errors.password}</span>}
            </div>
            
            <button type="submit" className="btn btn-primary" disabled={loading}>
              <i className="fas fa-sign-in-alt"></i> 
              {loading ? '로그인 중...' : '로그인'}
            </button>
          </form>
        )}

        {/* 회원가입 폼 */}
        {activeTab === 'register' && (
          <form className="auth-form" onSubmit={handleRegister}>
            {errors.register && <div className="error-message">{errors.register}</div>}
            
            <div className="form-group">
              <label htmlFor="register-username">사용자명</label>
              <input
                type="text"
                id="register-username"
                name="username"
                value={registerData.username}
                onChange={(e) => handleInputChange(e, 'register')}
                minLength="3"
                maxLength="20"
                required
              />
              {errors.username && <span className="field-error">{errors.username}</span>}
            </div>
            
            <div className="form-group">
              <label htmlFor="register-email">이메일</label>
              <input
                type="email"
                id="register-email"
                name="email"
                value={registerData.email}
                onChange={(e) => handleInputChange(e, 'register')}
                required
              />
              {errors.email && <span className="field-error">{errors.email}</span>}
            </div>
            
            <div className="form-group">
              <label htmlFor="register-password">비밀번호</label>
              <input
                type="password"
                id="register-password"
                name="password"
                value={registerData.password}
                onChange={(e) => handleInputChange(e, 'register')}
                minLength="6"
                required
              />
              {errors.password && <span className="field-error">{errors.password}</span>}
            </div>
            
            <div className="form-group">
              <label htmlFor="register-confirm-password">비밀번호 확인</label>
              <input
                type="password"
                id="register-confirm-password"
                name="confirmPassword"
                value={registerData.confirmPassword}
                onChange={(e) => handleInputChange(e, 'register')}
                required
              />
              {errors.confirmPassword && <span className="field-error">{errors.confirmPassword}</span>}
            </div>
            
            <button type="submit" className="btn btn-primary" disabled={loading}>
              <i className="fas fa-user-plus"></i> 
              {loading ? '회원가입 중...' : '회원가입'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default AuthForm;
