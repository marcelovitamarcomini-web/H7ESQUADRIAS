import { useEffect, useState } from 'react'
import './App.css'
import {
  aboutHighlights,
  contactHighlights,
  differentials,
  heroHighlights,
  navigation,
  projects,
  siteContent,
  solutions,
  type IconName,
} from './data/siteContent'
import { buildWhatsAppLink } from './utils/whatsapp'

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeProject, setActiveProject] = useState<(typeof projects)[number] | null>(
    null,
  )
  const whatsappLink = buildWhatsAppLink(
    siteContent.whatsapp.number,
    siteContent.whatsapp.message,
  )
  const currentYear = new Date().getFullYear()

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'))

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      elements.forEach((element) => element.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.18 },
    )

    elements.forEach((element) => observer.observe(element))

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const shouldLockScroll = isMenuOpen || Boolean(activeProject)
    document.body.classList.toggle('no-scroll', shouldLockScroll)

    return () => document.body.classList.remove('no-scroll')
  }, [activeProject, isMenuOpen])

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false)
        setActiveProject(null)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const closeMenu = () => setIsMenuOpen(false)

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="#inicio" onClick={closeMenu}>
            <img src="/brand-mark.svg" alt="" width="58" height="58" />
            <span className="brand-copy">
              <strong>{siteContent.brand.name}</strong>
              <small>Portas, janelas e esquadrias</small>
            </span>
          </a>

          <button
            type="button"
            className="mobile-toggle"
            onClick={() => setIsMenuOpen((value) => !value)}
            aria-expanded={isMenuOpen}
            aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
          >
            <Icon name={isMenuOpen ? 'close' : 'menu'} />
          </button>

          <nav className={`site-nav ${isMenuOpen ? 'is-open' : ''}`} aria-label="Principal">
            {navigation.map((item) => (
              <a
                key={item.href}
                className="site-nav__link"
                href={item.href}
                onClick={closeMenu}
              >
                {item.label}
              </a>
            ))}
            <a
              className="button button--solid header-cta"
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              onClick={closeMenu}
            >
              Falar no WhatsApp
              <Icon name="arrow" />
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero section" id="inicio">
          <div className="container hero-grid">
            <div className="hero-copy" data-reveal>
              <span className="eyebrow">{siteContent.hero.eyebrow}</span>
              <h1>{siteContent.hero.title}</h1>
              <p className="hero-subtitle">{siteContent.hero.subtitle}</p>
              <p className="hero-description">{siteContent.hero.description}</p>
              <p className="hero-supporting">{siteContent.hero.supporting}</p>

              <div className="chip-group">
                {siteContent.hero.chips.map((chip) => (
                  <span key={chip} className="chip">
                    {chip}
                  </span>
                ))}
              </div>

              <div className="hero-actions">
                <a
                  className="button button--accent"
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                >
                  Solicitar orcamento
                  <Icon name="arrow" />
                </a>
                <a className="button button--ghost" href="#contato">
                  Falar no WhatsApp
                </a>
              </div>

              <div className="hero-assurance">
                <Icon name="shield" />
                <span>{siteContent.hero.assurance}</span>
              </div>
            </div>

            <div className="hero-visual" data-reveal>
              <div className="hero-panel hero-panel--main">
                <span className="panel-label">Apresentacao premium e composicao equilibrada</span>
                <div className="frame-showcase">
                  {siteContent.hero.media.map((item, index) => (
                    <figure
                      key={item.src}
                      className={`hero-media-card ${index === 0 ? 'hero-media-card--large' : ''}`}
                    >
                      <img
                        src={item.src}
                        alt={item.alt}
                        loading={index === 0 ? 'eager' : 'lazy'}
                        fetchPriority={index === 0 ? 'high' : 'auto'}
                        decoding="async"
                      />
                      <figcaption className="hero-media-card__label">{item.label}</figcaption>
                    </figure>
                  ))}
                </div>

                <div className="hero-panel__highlights">
                  {heroHighlights.map((item) => (
                    <div key={item.label} className="hero-highlight">
                      <small>{item.label}</small>
                      <strong>{item.value}</strong>
                    </div>
                  ))}
                </div>

                <ul className="hero-checklist">
                  <li>
                    <Icon name="check" />
                    Estetica, funcionalidade e linguagem visual profissional.
                  </li>
                  <li>
                    <Icon name="check" />
                    Estrutura pensada para projetos residenciais e comerciais.
                  </li>
                  <li>
                    <Icon name="check" />
                    CTA estrategico para facilitar o contato pelo WhatsApp.
                  </li>
                </ul>
              </div>

              <div className="hero-panel hero-panel--metrics">
                {aboutHighlights.map((item) => (
                  <div key={item.title} className="metric-card">
                    <strong>{item.title}</strong>
                    <span>{item.description}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section section--light" id="sobre">
          <div className="container about-grid">
            <div data-reveal>
              <SectionHeading
                eyebrow={siteContent.about.eyebrow}
                title={siteContent.about.title}
                text={siteContent.brand.shortDescription}
              />
            </div>

            <div className="about-copy" data-reveal>
              {siteContent.about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}

              <div className="about-cards">
                {aboutHighlights.map((item) => (
                  <article key={item.title} className="about-card">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </article>
                ))}
              </div>
            </div>

            <div className="about-visual" data-reveal>
              <div className="about-visual__card">
                <div className="about-visual__media">
                  <img
                    src={siteContent.about.image.src}
                    alt={siteContent.about.image.alt}
                    loading="lazy"
                    decoding="async"
                  />
                  <span>{siteContent.about.image.badge}</span>
                </div>
                <span className="eyebrow eyebrow--dark">Visao institucional</span>
                <h3>Seu projeto com mais estetica, funcionalidade e confianca.</h3>
                <div className="about-visual__list">
                  <div>
                    <strong>Portas</strong>
                    <span>Presenca visual, uso diario e acabamento bem resolvido.</span>
                  </div>
                  <div>
                    <strong>Janelas</strong>
                    <span>Leveza, ventilacao e valorizacao do ambiente.</span>
                  </div>
                  <div>
                    <strong>Esquadrias</strong>
                    <span>Estrutura moderna para um conjunto mais sofisticado.</span>
                  </div>
                </div>
                <blockquote>
                  Atendimento profissional para quem busca acabamento, resistencia e boa apresentacao.
                </blockquote>
              </div>
            </div>
          </div>
        </section>

        <section className="section section--light section--soft" id="solucoes">
          <div className="container">
            <div data-reveal>
              <SectionHeading
                eyebrow={siteContent.solutionsIntro.eyebrow}
                title={siteContent.solutionsIntro.title}
                text={siteContent.solutionsIntro.text}
                align="center"
              />
            </div>

            <div className="solutions-grid">
              {solutions.map((solution) => (
                <article key={solution.title} className="solution-card" data-reveal>
                  <div className="icon-badge">
                    <Icon name={solution.icon} />
                  </div>
                  <h3>{solution.title}</h3>
                  <p>{solution.description}</p>
                  <span>{solution.highlight}</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section--dark" id="diferenciais">
          <div className="container differentials-grid">
            <div className="differentials-intro" data-reveal>
              <SectionHeading
                eyebrow={siteContent.differentialsIntro.eyebrow}
                title={siteContent.differentialsIntro.title}
                text={siteContent.differentialsIntro.text}
              />

              <div className="differentials-cta">
                <p>
                  Fale agora com a H7 ESQUADRIAS pelo WhatsApp e solicite seu atendimento.
                </p>
                <a
                  className="button button--accent"
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                >
                  Falar no WhatsApp
                  <Icon name="arrow" />
                </a>
              </div>
            </div>

            <div className="differentials-cards">
              {differentials.map((item) => (
                <article key={item.title} className="differential-card" data-reveal>
                  <div className="icon-badge icon-badge--dark">
                    <Icon name={item.icon} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section--light" id="projetos">
          <div className="container">
            <div data-reveal>
              <SectionHeading
                eyebrow={siteContent.projectsIntro.eyebrow}
                title={siteContent.projectsIntro.title}
                text={siteContent.projectsIntro.text}
                align="center"
              />
            </div>

            <div className="projects-grid">
              {projects.map((project) => (
                <button
                  key={project.title}
                  type="button"
                  className="project-card"
                  data-reveal
                  onClick={() => setActiveProject(project)}
                >
                  <div className="project-visual">
                    <img
                      src={project.image}
                      alt={project.alt}
                      loading="lazy"
                      decoding="async"
                      style={{ objectPosition: project.position }}
                    />
                  </div>
                  <div className="project-card__content">
                    <span className="project-card__tag">{project.category}</span>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <strong>
                      Ver detalhe
                      <Icon name="arrow" />
                    </strong>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="section cta-strip">
          <div className="container cta-strip__inner" data-reveal>
            <div>
              <span className="eyebrow">Contato rapido</span>
              <h2>{siteContent.cta.title}</h2>
              <p>{siteContent.cta.text}</p>
            </div>

            <a
              className="button button--light"
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
            >
              {siteContent.cta.button}
              <Icon name="arrow" />
            </a>
          </div>
        </section>

        <section className="section section--dark" id="contato">
          <div className="container contact-grid">
            <div data-reveal>
              <SectionHeading
                eyebrow={siteContent.contact.eyebrow}
                title={siteContent.contact.title}
                text={siteContent.contact.text}
              />
            </div>

            <div className="contact-layout">
              <article className="contact-card contact-card--primary" data-reveal>
                <span className="contact-card__eyebrow">Canal principal</span>
                <h3>WhatsApp direto para atendimento</h3>
                <p>
                  Fale com a H7 ESQUADRIAS e solicite seu atendimento de forma rapida pelo WhatsApp.
                </p>
                <a
                  className="button button--accent"
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                >
                  Chamar no WhatsApp
                  <Icon name="arrow" />
                </a>
                <small>{siteContent.whatsapp.display}</small>
              </article>

              <div className="contact-highlights">
                {contactHighlights.map((item) => (
                  <article key={item.title} className="contact-card" data-reveal>
                    <div className="icon-badge icon-badge--dark">
                      <Icon name={item.icon} />
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div className="footer-brand">
            <a className="brand brand--footer" href="#inicio">
              <img src="/brand-mark.svg" alt="" width="52" height="52" />
              <span className="brand-copy">
                <strong>{siteContent.brand.name}</strong>
                <small>{siteContent.brand.tagline}</small>
              </span>
            </a>
            <p>{siteContent.footer.phrase}</p>
          </div>

          <div className="footer-links">
            {navigation.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </div>

          <div className="footer-cta">
            <a
              className="button button--solid"
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp
              <Icon name="arrow" />
            </a>
            <small>{currentYear} H7 ESQUADRIAS. Todos os direitos reservados.</small>
          </div>
        </div>
      </footer>

      <a
        className="floating-whatsapp"
        href={whatsappLink}
        target="_blank"
        rel="noreferrer"
        aria-label="Falar com a H7 ESQUADRIAS pelo WhatsApp"
      >
        <Icon name="whatsapp" />
        <span>WhatsApp</span>
      </a>

      {activeProject ? (
        <div
          className="modal-backdrop"
          role="presentation"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="project-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close"
              aria-label="Fechar galeria"
              onClick={() => setActiveProject(null)}
            >
              <Icon name="close" />
            </button>

            <div className="project-modal__visual">
              <img
                src={activeProject.image}
                alt={activeProject.alt}
                loading="eager"
                decoding="async"
                style={{ objectPosition: activeProject.position }}
              />
            </div>

            <div className="project-modal__content">
              <span className="project-card__tag">{activeProject.category}</span>
              <h3 id="project-modal-title">{activeProject.title}</h3>
              <p>{activeProject.description}</p>
              <p>{activeProject.detail}</p>
              <a
                className="button button--accent"
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
              >
                Solicitar atendimento
                <Icon name="arrow" />
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  )
}

type SectionHeadingProps = {
  eyebrow: string
  title: string
  text: string
  align?: 'left' | 'center'
}

function SectionHeading({
  eyebrow,
  title,
  text,
  align = 'left',
}: SectionHeadingProps) {
  return (
    <div className={`section-heading section-heading--${align}`}>
      <span className="eyebrow eyebrow--dark">{eyebrow}</span>
      <h2>{title}</h2>
      <p>{text}</p>
    </div>
  )
}

function Icon({ name }: { name: IconName | 'menu' | 'close' | 'arrow' | 'check' }) {
  const commonProps = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '1.9',
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  }

  switch (name) {
    case 'menu':
      return (
        <svg {...commonProps}>
          <path d="M4 7h16" />
          <path d="M4 12h16" />
          <path d="M4 17h16" />
        </svg>
      )
    case 'close':
      return (
        <svg {...commonProps}>
          <path d="M6 6l12 12" />
          <path d="M18 6L6 18" />
        </svg>
      )
    case 'arrow':
      return (
        <svg {...commonProps}>
          <path d="M5 12h14" />
          <path d="M13 5l7 7-7 7" />
        </svg>
      )
    case 'check':
      return (
        <svg {...commonProps}>
          <path d="M5 12.5l4.2 4.2L19 7" />
        </svg>
      )
    case 'whatsapp':
      return (
        <svg {...commonProps}>
          <path d="M20 11.3a8 8 0 0 1-11.7 7L4 20l1.1-4.1A8 8 0 1 1 20 11.3Z" />
          <path d="M9.1 8.8c.3-.7.7-.7 1-.7.2 0 .5 0 .7.1.2.1.5.6.6.8.1.2.2.6 0 .9-.2.2-.3.4-.5.6-.2.2-.3.4-.1.8.2.4.8 1.4 1.9 2.2 1.3.9 2.4 1.2 2.8 1.4.4.1.6.1.8-.1.3-.3.6-.7.7-1 .2-.3.4-.3.7-.2.3.1 1.7.8 2 .9.3.2.5.2.6.4.1.1.1.9-.2 1.6-.3.7-1.8 1.4-2.5 1.4-.7 0-1.6.2-5.4-1.4-3.1-1.3-5-4.6-5.1-4.8-.1-.2-1.3-1.7-1.3-3.3 0-1.6.8-2.3 1.1-2.6Z" />
        </svg>
      )
    case 'phone':
      return (
        <svg {...commonProps}>
          <path d="M7 4h3l1 4-2 1.5a15.4 15.4 0 0 0 5.5 5.5L16 13l4 1v3a2 2 0 0 1-2 2h-1C10.4 19 5 13.6 5 7V6a2 2 0 0 1 2-2Z" />
        </svg>
      )
    case 'shield':
      return (
        <svg {...commonProps}>
          <path d="M12 3l7 3v5c0 4.3-2.6 8.3-7 10-4.4-1.7-7-5.7-7-10V6l7-3Z" />
          <path d="M9.5 12l1.7 1.7L14.8 10" />
        </svg>
      )
    case 'door':
      return (
        <svg {...commonProps}>
          <path d="M7 3h10v18H7z" />
          <path d="M12.5 12h.01" />
          <path d="M5 21h14" />
        </svg>
      )
    case 'window':
      return (
        <svg {...commonProps}>
          <rect x="4" y="4" width="16" height="16" rx="2" />
          <path d="M12 4v16" />
          <path d="M4 12h16" />
        </svg>
      )
    case 'frame':
      return (
        <svg {...commonProps}>
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <path d="M7 8h10" />
          <path d="M7 12h10" />
          <path d="M7 16h5" />
        </svg>
      )
    case 'measure':
      return (
        <svg {...commonProps}>
          <path d="M4 7l3-3 13 13-3 3L4 7Z" />
          <path d="M9 6l-3 3" />
          <path d="M12 9l-3 3" />
          <path d="M15 12l-3 3" />
        </svg>
      )
    case 'home':
      return (
        <svg {...commonProps}>
          <path d="M3 11.5L12 4l9 7.5" />
          <path d="M6 10.5V20h12v-9.5" />
          <path d="M10 20v-5h4v5" />
        </svg>
      )
    case 'building':
      return (
        <svg {...commonProps}>
          <path d="M4 20V7l8-3 8 3v13" />
          <path d="M9 10h.01" />
          <path d="M15 10h.01" />
          <path d="M9 14h.01" />
          <path d="M15 14h.01" />
          <path d="M12 20v-3" />
        </svg>
      )
    case 'flash':
      return (
        <svg {...commonProps}>
          <path d="M13 2L5 14h6l-1 8 8-12h-6l1-8Z" />
        </svg>
      )
    case 'detail':
      return (
        <svg {...commonProps}>
          <circle cx="12" cy="12" r="7" />
          <path d="M12 9v3l2 2" />
          <path d="M4 4l2 2" />
        </svg>
      )
    case 'finish':
      return (
        <svg {...commonProps}>
          <path d="M4 17l5-5 3 3 8-8" />
          <path d="M14 7h6v6" />
        </svg>
      )
    case 'alignment':
      return (
        <svg {...commonProps}>
          <path d="M4 7h16" />
          <path d="M7 12h10" />
          <path d="M10 17h4" />
          <path d="M6 4v16" />
          <path d="M18 4v16" />
        </svg>
      )
    case 'support':
      return (
        <svg {...commonProps}>
          <path d="M4 13a8 8 0 0 1 16 0" />
          <path d="M4 13v4a2 2 0 0 0 2 2h2v-6H6a2 2 0 0 0-2 2Z" />
          <path d="M20 13v4a2 2 0 0 1-2 2h-2v-6h2a2 2 0 0 1 2 2Z" />
          <path d="M12 19v2" />
        </svg>
      )
    case 'compass':
      return (
        <svg {...commonProps}>
          <circle cx="12" cy="12" r="8" />
          <path d="M15.5 8.5l-2 5-5 2 2-5 5-2Z" />
        </svg>
      )
    default:
      return (
        <svg {...commonProps}>
          <circle cx="12" cy="12" r="8" />
        </svg>
      )
  }
}

export default App
