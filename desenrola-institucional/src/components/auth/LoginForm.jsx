import { useState } from 'react';
import { AuthInput } from './AuthField';
import {
  authenticate,
  DEMO_CREDENTIALS,
  saveSession,
} from '../../lib/auth';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function wait(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

export function LoginForm({ onSuccess }) {
  const [form, setForm] = useState({
    email: '',
    senha: '',
    remember: true,
  });
  const [errors, setErrors] = useState({});
  const [feedback, setFeedback] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setFeedback(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const nextErrors = {};

    if (!form.email.trim()) {
      nextErrors.email = 'Informe seu e-mail funcional.';
    } else if (!EMAIL_PATTERN.test(form.email.trim())) {
      nextErrors.email = 'Digite um e-mail válido, como nome@desenrola.com.br.';
    }

    if (!form.senha) {
      nextErrors.senha = 'Informe sua senha de acesso.';
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    setFeedback(null);

    await wait(450);

    const user = authenticate(form.email, form.senha);

    if (!user) {
      setSubmitting(false);
      setFeedback({
        tone: 'error',
        message: 'E-mail ou senha inválidos. Confira os dados e tente novamente.',
      });
      return;
    }

    saveSession(user, form.remember);
    setSubmitting(false);
    onSuccess(user);
  };

  const fillDemoAccess = () => {
    setForm({
      email: DEMO_CREDENTIALS.email,
      senha: DEMO_CREDENTIALS.senha,
      remember: true,
    });
    setErrors({});
    setFeedback(null);
  };

  return (
    <div>
      <h1 className="auth-serif text-[26px] font-semibold leading-tight text-[#1f1c1c]">
        Bem-vindo de volta
      </h1>
      <p className="mt-1 text-[11.5px] leading-relaxed text-[#7b7474]">
        Use seu e-mail funcional e senha para abrir o seu turno.
      </p>

      <form className="mt-4 space-y-3" noValidate onSubmit={handleSubmit}>
        <AuthInput
          autoComplete="email"
          error={errors.email}
          icon="mail"
          id="login-email"
          label="E-mail funcional"
          onChange={(event) => updateField('email', event.target.value)}
          placeholder="nome@desenrola.com.br"
          type="email"
          value={form.email}
        />

        <AuthInput
          autoComplete="current-password"
          error={errors.senha}
          icon="lock"
          id="login-senha"
          label="Senha"
          onChange={(event) => updateField('senha', event.target.value)}
          placeholder="Sua senha de acesso"
          trailing={
            <button
              aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
              className="flex h-8 w-8 items-center justify-center rounded-md text-[#a39b9b] transition-colors hover:bg-[#f6f2f2] hover:text-[#7a1212]"
              onClick={() => setShowPassword((current) => !current)}
              type="button"
            >
              <span className="material-symbols-outlined text-[18px]">
                {showPassword ? 'visibility_off' : 'visibility'}
              </span>
            </button>
          }
          type={showPassword ? 'text' : 'password'}
          value={form.senha}
        />

        <div className="flex items-center justify-between gap-3 pt-0.5">
          <label className="flex cursor-pointer select-none items-center gap-1.5 text-[10.5px] text-[#4b4646]">
            <input
              checked={form.remember}
              className="h-4 w-4 cursor-pointer rounded border-[#d8d1d1] accent-[#7a1212]"
              onChange={(event) => updateField('remember', event.target.checked)}
              type="checkbox"
            />
            Manter conectado
          </label>
          <button
            className="bg-transparent p-0 text-[10.5px] font-semibold text-[#7a1212] transition-colors hover:text-[#5d0c0e] hover:underline"
            onClick={() =>
              setFeedback({
                tone: 'info',
                message:
                  'Para redefinir a senha, procure a gerência da casa ou envie um e-mail para gestao@desenrola.com.br.',
              })
            }
            type="button"
          >
            Esqueci minha senha
          </button>
        </div>

        {feedback ? (
          <div
            className={`flex items-start gap-2 rounded-lg border px-3 py-2 text-[10.5px] leading-snug ${
              feedback.tone === 'error'
                ? 'border-[#f0c2bd] bg-[#fdf2f1] text-[#b42318]'
                : 'border-[#ecd9b8] bg-[#fdf8ee] text-[#8a5a13]'
            }`}
            role={feedback.tone === 'error' ? 'alert' : 'status'}
          >
            <span className="material-symbols-outlined mt-px text-[15px]">
              {feedback.tone === 'error' ? 'error' : 'info'}
            </span>
            <span>{feedback.message}</span>
          </div>
        ) : null}

        <button
          className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#7a1212] text-[12.5px] font-semibold text-white shadow-[0_8px_20px_-10px_rgba(122,18,18,0.85)] transition-all duration-200 hover:bg-[#661010] disabled:cursor-not-allowed disabled:opacity-70"
          disabled={submitting}
          type="submit"
        >
          {submitting ? (
            <span className="material-symbols-outlined animate-spin text-[17px]">
              progress_activity
            </span>
          ) : null}
          <span>{submitting ? 'Entrando...' : 'Entrar no portal'}</span>
          {!submitting ? (
            <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
          ) : null}
        </button>
      </form>

      <div className="mt-4 rounded-lg border border-[#ebe6e6] bg-[#faf9f9] p-3">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[10.5px] font-bold text-[#3f3a3a]">Acesso de demonstração</p>
            <p className="mt-0.5 break-words text-[10px] leading-snug text-[#8a8383]">
              {DEMO_CREDENTIALS.email} · {DEMO_CREDENTIALS.senha}
            </p>
          </div>
          <button
            className="h-8 shrink-0 rounded-md border border-[#ddd6d6] bg-white px-3 text-[10.5px] font-semibold text-[#4b4646] shadow-sm transition-colors hover:bg-[#f7f3f3]"
            onClick={fillDemoAccess}
            type="button"
          >
            Preencher
          </button>
        </div>
      </div>
    </div>
  );
}
