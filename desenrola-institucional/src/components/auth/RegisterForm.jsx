import { useState } from 'react';
import { AuthInput, AuthSelect } from './AuthField';
import { CARGOS, registerUser, saveSession } from '../../lib/auth';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function wait(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

export function RegisterForm({ onSuccess }) {
  const [form, setForm] = useState({
    nome: '',
    email: '',
    cargo: '',
    senha: '',
    confirmarSenha: '',
  });
  const [errors, setErrors] = useState({});
  const [feedback, setFeedback] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setFeedback(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const nextErrors = {};

    if (!form.nome.trim()) {
      nextErrors.nome = 'Informe seu nome completo.';
    } else if (form.nome.trim().length < 2) {
      nextErrors.nome = 'Digite um nome válido.';
    }

    if (!form.email.trim()) {
      nextErrors.email = 'Informe seu e-mail funcional.';
    } else if (!EMAIL_PATTERN.test(form.email.trim())) {
      nextErrors.email = 'Digite um e-mail válido, como nome@desenrola.com.br.';
    }

    if (!form.cargo) {
      nextErrors.cargo = 'Selecione seu cargo ou função.';
    } else if (!CARGOS.includes(form.cargo)) {
      nextErrors.cargo = 'Selecione uma das funções disponíveis.';
    }

    if (!form.senha) {
      nextErrors.senha = 'Crie uma senha de acesso.';
    } else if (form.senha.length < 6) {
      nextErrors.senha = 'Use ao menos 6 caracteres.';
    }

    if (!form.confirmarSenha) {
      nextErrors.confirmarSenha = 'Repita a senha criada.';
    } else if (form.confirmarSenha !== form.senha) {
      nextErrors.confirmarSenha = 'As senhas não coincidem.';
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    setFeedback(null);

    await wait(600);

    const result = registerUser({
      nome: form.nome,
      email: form.email,
      senha: form.senha,
      cargo: form.cargo,
    });

    if (!result.ok) {
      setSubmitting(false);

      if (result.error.includes('e-mail')) {
        setErrors({ email: result.error });
      } else {
        setFeedback({ tone: 'error', message: result.error });
      }

      return;
    }

    saveSession(result.user, true);
    setSubmitting(false);
    onSuccess(result.user);
  };

  return (
    <div>
      <h1 className="auth-serif text-[26px] font-semibold leading-tight text-[#1f1c1c]">
        Criar cadastro
      </h1>
      <p className="mt-1 text-[11.5px] leading-relaxed text-[#7b7474]">
        Preencha seus dados para solicitar acesso ao portal da equipe.
      </p>

      <form className="mt-4 space-y-3" noValidate onSubmit={handleSubmit}>
        <AuthInput
          autoComplete="name"
          error={errors.nome}
          id="register-nome"
          label="Nome completo"
          onChange={(event) => updateField('nome', event.target.value)}
          placeholder="Ex. Mariana Souza"
          type="text"
          value={form.nome}
        />

        <AuthInput
          autoComplete="email"
          error={errors.email}
          id="register-email"
          label="E-mail funcional"
          onChange={(event) => updateField('email', event.target.value)}
          placeholder="nome@desenrola.com.br"
          type="email"
          value={form.email}
        />

        <AuthSelect
          error={errors.cargo}
          id="register-cargo"
          label="Cargo / Função"
          onChange={(event) => updateField('cargo', event.target.value)}
          options={CARGOS}
          placeholder="Selecione sua função"
          value={form.cargo}
        />

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <AuthInput
            autoComplete="new-password"
            error={errors.senha}
            id="register-senha"
            label="Senha"
            onChange={(event) => updateField('senha', event.target.value)}
            placeholder="Crie uma senha"
            type="password"
            value={form.senha}
          />

          <AuthInput
            autoComplete="new-password"
            error={errors.confirmarSenha}
            id="register-confirmar-senha"
            label="Confirmar senha"
            onChange={(event) => updateField('confirmarSenha', event.target.value)}
            placeholder="Repita a senha"
            type="password"
            value={form.confirmarSenha}
          />
        </div>

        {feedback ? (
          <div
            className="flex items-start gap-2 rounded-lg border border-[#f0c2bd] bg-[#fdf2f1] px-3 py-2 text-[10.5px] leading-snug text-[#b42318]"
            role="alert"
          >
            <span className="material-symbols-outlined mt-px text-[15px]">error</span>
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
          <span>{submitting ? 'Criando acesso...' : 'Criar meu acesso'}</span>
          {!submitting ? (
            <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
          ) : null}
        </button>
      </form>
    </div>
  );
}
