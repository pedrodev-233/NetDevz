import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Register.css';

function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    username: '',
    email: '',
    password: '',
  });
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const updateField = (event) => {
    setForm((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  };

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    setStatus('');
    setLoading(true);

    try {
      const response = await fetch('http://localhost:8000/register/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.error || 'Não foi possível criar sua conta.');
      }

      setStatus('Conta criada com sucesso!');
      try {
        const profile = JSON.parse(localStorage.getItem('netdevz-profile')) || {};
        localStorage.setItem('netdevz-profile', JSON.stringify({ ...profile, owner: form.username }));
      } catch {
        localStorage.setItem('netdevz-profile', JSON.stringify({ owner: form.username }));
      }
      setForm({ username: '', email: '', password: '' });
      navigate('/profile');
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">
      <header className="register-header">
        <a className="brand" href="/">
          <span className="brand-mark">&lt;/&gt;</span>
          <span>NetDevz</span>
        </a>
        <a className="back-link" href="/">← Voltar ao início</a>
      </header>

      <main className="register-main">
        <section className="register-intro">
          <div className="register-glow" />
          <span className="kicker">Comece sua jornada</span>
          <h1>Construa seu futuro na tecnologia.</h1>
          <p>Crie sua conta e tenha acesso a trilhas, projetos e uma comunidade feita para ajudar você a evoluir.</p>
          <div className="register-benefits">
            <span><b>01</b> Trilhas práticas</span>
            <span><b>02</b> Projetos reais</span>
            <span><b>03</b> Comunidade ativa</span>
          </div>
        </section>

        <section className="register-card" aria-labelledby="register-title">
          <span className="form-kicker">Cadastro gratuito</span>
          <h2 id="register-title">Criar conta</h2>
          <p className="form-subtitle">Preencha seus dados para entrar na NetDevz.</p>

          <form onSubmit={submit}>
            <label htmlFor="username">Nome de usuário</label>
            <input
              id="username"
              name="username"
              type="text"
              value={form.username}
              onChange={updateField}
              placeholder="seu_usuario"
              autoComplete="username"
              required
            />

            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={updateField}
              placeholder="voce@email.com"
              autoComplete="email"
              required
            />

            <label htmlFor="password">Senha</label>
            <input
              id="password"
              name="password"
              type="password"
              value={form.password}
              onChange={updateField}
              placeholder="Crie uma senha segura"
              autoComplete="new-password"
              required
            />

            {error && <div className="form-message error" role="alert">{error}</div>}
            {status && <div className="form-message success" role="status">{status}</div>}

            <button type="submit" disabled={loading}>
              {loading ? 'Criando conta...' : 'Criar minha conta'} <span>→</span>
            </button>
          </form>
        </section>
      </main>
    </div>
  );
}

export default Register;
