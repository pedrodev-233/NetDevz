import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';

function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    username: '',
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
      const response = await fetch('http://localhost:8000/auth/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(form),
      });
      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.error || 'Não foi possível entrar.');
      }

      setStatus(data.message || 'Login realizado com sucesso!');
      try {
        const profile = JSON.parse(localStorage.getItem('netdevz-profile')) || {};
        localStorage.setItem('netdevz-profile', JSON.stringify({ ...profile, owner: form.username }));
      } catch {
        localStorage.setItem('netdevz-profile', JSON.stringify({ owner: form.username }));
      }
      navigate('/profile');
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <header className="login-header">
        <a className="brand" href="/">
          <span className="brand-mark">&lt;/&gt;</span>
          <span>NetDevz</span>
        </a>
        <a className="back-link" href="/">← Voltar ao início</a>
      </header>

      <main className="login-main">
        <section className="login-intro">
          <div className="login-glow" />
          <span className="kicker">Área de membros</span>
          <h1>Continue evoluindo.</h1>
          <p>Entre na NetDevz para acompanhar suas trilhas, projetos e conexões com a comunidade.</p>
        </section>

        <section className="login-card" aria-labelledby="login-title">
          <span className="form-kicker">Bem-vindo de volta</span>
          <h2 id="login-title">Entrar</h2>
          <p className="form-subtitle">Use seu nome de usuário e senha.</p>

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

            <label htmlFor="password">Senha</label>
            <input
              id="password"
              name="password"
              type="password"
              value={form.password}
              onChange={updateField}
              placeholder="Sua senha"
              autoComplete="current-password"
              required
            />

            {error && <div className="form-message error" role="alert">{error}</div>}
            {status && <div className="form-message success" role="status">{status}</div>}

            <button type="submit" disabled={loading}>
              {loading ? 'Entrando...' : 'Entrar'} <span>→</span>
            </button>
          </form>

          <p className="login-register">Ainda não tem conta? <a href="/register">Criar conta</a></p>
        </section>
      </main>
    </div>
  );
}

export default Login;
