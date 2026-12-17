import './LandingPage.css';

const features = [
  {
    icon: '</>',
    title: 'Aprenda na prática',
    text: 'Trilhas guiadas, desafios reais e projetos que ajudam você a evoluir de verdade.',
  },
  {
    icon: '{}',
    title: 'Conecte-se',
    text: 'Encontre desenvolvedores, troque experiências e construa sua rede profissional.',
  },
  {
    icon: '↗',
    title: 'Mostre seu trabalho',
    text: 'Organize seus projetos em um portfólio que destaque suas habilidades.',
  },
];

const tracks = [
  { name: 'Frontend', detail: 'React, interfaces e UX', code: '01' },
  { name: 'Backend', detail: 'APIs, dados e arquitetura', code: '02' },
  { name: 'DevOps', detail: 'Cloud, CI/CD e infraestrutura', code: '03' },
];

function LandingPage() {
  return (
    <div className="landing">
      <header className="navbar">
        <a className="brand" href="#top" aria-label="NetDevz início">
          <span className="brand-mark">&lt;/&gt;</span>
          <span>NetDevz</span>
        </a>
        <nav aria-label="Navegação principal">
          <a href="#recursos">Recursos</a>
          <a href="#trilhas">Trilhas</a>
          <a href="#comunidade">Comunidade</a>
          <a href="/login">Entrar</a>
        </nav>
        <a className="nav-cta" href="/register">Começar agora</a>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-glow" />
          <div className="hero-copy">
            <div className="eyebrow"><span /> Plataforma para quem constrói o futuro</div>
            <h1>Seu próximo nível em tecnologia começa aqui.</h1>
            <p>
              Aprenda, pratique e evolua com uma plataforma feita para desenvolvedores
              e estudantes que querem transformar conhecimento em oportunidade.
            </p>
            <div className="hero-actions" id="começar">
              <a className="button primary" href="#trilhas">Explorar trilhas <span>→</span></a>
              <a className="button secondary" href="#comunidade">Conhecer comunidade</a>
            </div>
            <div className="social-proof">
              <div className="avatars"><b>A</b><b>M</b><b>J</b></div>
              <p><strong>+500</strong> devs e estudantes crescendo juntos</p>
            </div>
          </div>

          <div className="hero-visual" aria-label="Painel de progresso da NetDevz">
            <div className="code-window">
              <div className="window-bar">
                <div><i /><i /><i /></div>
                <span>projeto-netdevz.js</span>
              </div>
              <div className="code-lines">
                <div><em>1</em><code><b>const</b> desenvolvedor = {'{'}</code></div>
                <div><em>2</em><code>&nbsp;&nbsp;habilidades: <q>'em evolução'</q>,</code></div>
                <div><em>3</em><code>&nbsp;&nbsp;objetivo: <q>'ser extraordinário'</q></code></div>
                <div><em>4</em><code>{'}'};</code></div>
                <div><em>5</em><code>&nbsp;</code></div>
                <div><em>6</em><code>desenvolvedor.<b className="function">evoluir</b>();</code></div>
              </div>
            </div>
            <div className="progress-card">
              <div className="progress-head">
                <span>Seu progresso</span>
                <strong>72%</strong>
              </div>
              <div className="progress-track"><span /></div>
              <div className="progress-meta"><span>Frontend</span><span>18/25 módulos</span></div>
            </div>
          </div>
        </section>

        <section className="features" id="recursos">
          <div className="section-heading">
            <div>
              <span className="kicker">Tudo em um só lugar</span>
              <h2>Construa sua jornada tech</h2>
            </div>
            <p>Ferramentas e conteúdo pensados para você sair do tutorial e começar a criar.</p>
          </div>
          <div className="feature-grid">
            {features.map((feature) => (
              <article className="feature-card" key={feature.title}>
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
                <a href="#trilhas">Saiba mais <span>→</span></a>
              </article>
            ))}
          </div>
        </section>

        <section className="tracks" id="trilhas">
          <div className="tracks-copy">
            <span className="kicker">Escolha seu caminho</span>
            <h2>Trilhas para transformar intenção em habilidade.</h2>
            <p>Conteúdo organizado por níveis, com desafios práticos e feedback para acelerar sua evolução.</p>
            <a className="text-link" href="#começar">Ver todas as trilhas →</a>
          </div>
          <div className="track-list">
            {tracks.map((track) => (
              <article key={track.name}>
                <span className="track-code">{track.code}</span>
                <div><h3>{track.name}</h3><p>{track.detail}</p></div>
                <span className="track-arrow">↗</span>
              </article>
            ))}
          </div>
        </section>

        <section className="community" id="comunidade">
          <div>
            <span className="kicker">Juntos chegamos mais longe</span>
            <h2>Pronto para construir o que vem depois?</h2>
          </div>
          <a className="button light" href="/register">Criar conta gratuita <span>→</span></a>
        </section>
      </main>

      <footer>
        <a className="brand" href="#top"><span className="brand-mark">&lt;/&gt;</span><span>NetDevz</span></a>
        <p>© 2026 NetDevz. Código, comunidade e carreira.</p>
      </footer>
    </div>
  );
}

export default LandingPage;
