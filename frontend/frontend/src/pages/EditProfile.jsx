import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api';
import './EditProfile.css';

const DEFAULT_PROFILE = {
  owner: '',
  description: '',
  level: 'es',
  country: 'br',
};

const LEVELS = [
  ['es', 'Estagiário'],
  ['jr', 'Junior'],
  ['pl', 'Pleno'],
  ['se', 'Senior'],
];

const COUNTRIES = [
  ['br', 'Brasil'],
  ['pt', 'Portugal'],
  ['es', 'Espanha'],
  ['eu', 'EUA'],
  ['in', 'Inglaterra'],
  ['al', 'Alemanha'],
];

function EditProfile() {
  const navigate = useNavigate();
  const [form, setForm] = useState(DEFAULT_PROFILE);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let active = true;

    api('/DashboardProfile/')
      .then((data) => {
        if (active) setForm(data);
      })
      .catch((requestError) => {
        if (active) setError(requestError.message);
      });

    return () => {
      active = false;
    };
  }, []);

  const updateField = (event) => {
    setSaved(false);
    setError('');
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const submit = async (event) => {
    event.preventDefault();
    setSaved(false);
    setError('');
    setLoading(true);

    try {
      const data = await api('/DashboardProfile/', {
        method: 'POST',
        body: JSON.stringify({
          description: form.description,
          level: form.level,
          country: form.country,
        }),
      });

      setForm((current) => ({
        ...current,
        description: data.description,
        level: data.level,
        country: data.country,
        owner: data.owner,
      }));
      setSaved(true);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="edit-profile-page">
      <header className="edit-profile-header">
        <Link className="edit-profile-brand" to="/">
          <span className="brand-mark">&lt;/&gt;</span>
          <span>NetDevz</span>
        </Link>
        <Link className="edit-profile-back" to="/profile">← Voltar ao perfil</Link>
      </header>

      <main className="edit-profile-main">
        <section className="edit-profile-intro">
          <span className="edit-profile-kicker">Configurações do perfil</span>
          <h1>Edite sua bio.</h1>
          <p>Atualize as informações públicas do seu perfil de desenvolvedor.</p>
        </section>

        <section className="edit-profile-card" aria-labelledby="edit-profile-title">
          <h2 id="edit-profile-title">Informações do perfil</h2>

          <form onSubmit={submit}>
            <label htmlFor="owner">Usuário (owner)</label>
            <input id="owner" name="owner" value={form.owner} readOnly />

            <label htmlFor="description">Bio (description)</label>
            <textarea
              id="description"
              name="description"
              value={form.description}
              onChange={updateField}
              maxLength={500}
              rows={6}
              required
            />
            <small>{form.description.length}/500 caracteres</small>

            <label htmlFor="level">Nível (level)</label>
            <select id="level" name="level" value={form.level} onChange={updateField}>
              {LEVELS.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
            </select>

            <label htmlFor="country">País (country)</label>
            <select id="country" name="country" value={form.country} onChange={updateField}>
              {COUNTRIES.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
            </select>

            {error && <div className="edit-profile-status error" role="alert">{error}</div>}
            {saved && <div className="edit-profile-status" role="status">Perfil atualizado com sucesso!</div>}

            <div className="edit-profile-actions">
              <button type="button" className="secondary" onClick={() => navigate('/profile')}>Cancelar</button>
              <button type="submit" className="primary" disabled={loading}>
                {loading ? 'Salvando...' : 'Salvar alterações'} <span>→</span>
              </button>
            </div>
          </form>
        </section>
      </main>
    </div>
  );
}

export default EditProfile;
