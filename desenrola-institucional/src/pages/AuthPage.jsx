import { useState } from 'react';
import { AuthLayout } from '../components/auth/AuthLayout';
import { AuthTabs } from '../components/auth/AuthTabs';
import { LoginForm } from '../components/auth/LoginForm';
import { RegisterForm } from '../components/auth/RegisterForm';
import '../styles/auth.css';

export function AuthPage({ onAuthenticated, onNavigate }) {
  const [tab, setTab] = useState('login');

  return (
    <AuthLayout onNavigate={onNavigate}>
      <div className="w-full min-w-0 rounded-2xl bg-white p-5 shadow-[0_20px_60px_-30px_rgba(20,10,10,0.45)] ring-1 ring-black/[0.03] sm:p-7">
        <AuthTabs activeTab={tab} onChange={setTab} />

        <div
          aria-labelledby={`tab-${tab}`}
          className="auth-tab-panel mt-5"
          id={`panel-${tab}`}
          key={tab}
          role="tabpanel"
        >
          {tab === 'login' ? (
            <LoginForm onSuccess={(user) => onAuthenticated(user, 'login')} />
          ) : (
            <RegisterForm onSuccess={(user) => onAuthenticated(user, 'register')} />
          )}
        </div>
      </div>
    </AuthLayout>
  );
}
