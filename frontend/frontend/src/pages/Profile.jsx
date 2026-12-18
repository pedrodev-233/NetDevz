import { Link } from 'react-router-dom';
import './Profile.css';

const LEVELS = {
  es: 'Estagiário',
  jr: 'Junior',
  pl: 'Pleno',
  se: 'Senior',
};

const COUNTRIES = {
  br: 'Brasil',
  pt: 'Portugal',
  es: 'Espanha',
  eu: 'EUA',
  in: 'Inglaterra',
  al: 'Alemanha',
};

const DEFAULT_PROFILE = {
  owner: 'alex_dev',
  description: 'Desenvolvedor apaixonado por criar produtos úteis e colaborar com comunidades de tecnologia.',
  level: 'jr',
  country: 'br',
};

function getProfile() {
  try {
    const saved = JSON.parse(localStorage.getItem('netdevz-profile'));
    return saved ? { ...DEFAULT_PROFILE, ...saved } : DEFAULT_PROFILE;
  } catch {
    return DEFAULT_PROFILE;
  }
}

function Profile() {
  const profile = getProfile();

  return (
    <div className="profile-page">
      <header className="profile-header">
        <Link className="profile-brand" to="/">
          <span className="brand-mark">&lt;/&gt;</span>
          <span>NetDevz</span>
        </Link>
        <Link className="profile-back" to="/">← Voltar ao início</Link>
      </header>

      <main className="profile-main">
        <section className="profile-card" aria-labelledby="profile-title">
          <div className="profile-avatar" aria-hidden="true">
            {profile.owner ? String(profile.owner).charAt(0).toUpperCase() : 'N'}
          </div>
          <div className="profile-heading">
            <span className="profile-kicker">Perfil do desenvolvedor</span>
            <h1 id="profile-title">{profile.owner}</h1>
            <div className="profile-tags">
              <span>{LEVELS[profile.level] || profile.level}</span>
              <span>{COUNTRIES[profile.country] || profile.country}</span>
            </div>
          </div>

          <div className="profile-bio">
            <div className="profile-bio-heading">
              <h2>Bio</h2>
              <Link className="edit-profile-link" to="/profile/edit">Editar bio <span>→</span></Link>
            </div>
            <p>{profile.description || 'Nenhuma bio cadastrada.'}</p>
          </div>
        </section>
      </main>
    </div>
  );
}

export { DEFAULT_PROFILE, getProfile };
export default Profile;
