import { useEffect, useRef, useState } from 'react'
import './App.css'
import { Canvas } from '@react-three/fiber'
import Dog from './components/Dog'
import LoadingScreen from './components/LoadingScreen'
import CustomCursor from './components/CustomCursor'

const PROJECTS = [
  {
    id: 'tomorrowland',
    year: '2020-ONGOING',
    title: 'Tomorrowland',
    image: '/tommorowland.webp',
    description:
      'An immersive digital festival universe uniting real-time 3D storytelling, spatial soundscapes, and global audiences online. Built to translate the spectacle of the main stage into an interactive browser experience.',
    tags: ['Interactive 3D', 'WebGL', 'Creative Direction'],
  },
  {
    id: 'navy-pier',
    year: '2018-Today',
    title: 'Navy Pier',
    image: '/navy-pier.webp',
    description:
      "A vibrant editorial platform showcasing Chicago's iconic lakefront landmark with fluid motion and atmospheric photography. Engineered for fast discovery across events, dining, and seasonal attractions.",
    tags: ['Art Direction', 'Motion Design', 'Frontend'],
  },
  {
    id: 'msi-chicago',
    year: '2015-Today',
    title: 'MSI Chicago',
    image: '/msi-chicago.webp',
    description:
      "A curiosity-driven digital experience celebrating science, innovation, and hands-on exhibits at the Museum of Science and Industry. Layered typography and kinetic transitions invite visitors to explore before stepping inside.",
    tags: ['UX Strategy', 'GSAP', 'Design System'],
  },
  {
    id: 'louises-phone',
    year: '2016',
    title: "This Was Louise's Phone",
    image: '/phone.webp',
    description:
      'An intimate interactive narrative reconstructed through messages, photos, and memories left inside a lost smartphone. Paced like a short film to balance emotional storytelling with tactile micro-interactions.',
    tags: ['Storytelling', 'Interaction Design', 'Audio'],
  },
  {
    id: 'kikk-festival',
    year: '2012-TODAY',
    title: 'KIKK Festival',
    image: '/kikk.webp',
    description:
      'An annual digital identity crafted for the international festival of digital and creative cultures in Namur. Expressive color palettes and playful geometry reinvent the platform with every edition.',
    tags: ['Brand Identity', 'Web Design', 'Creative Dev'],
  },
  {
    id: 'kennedy-center',
    year: '2017',
    title: 'The Kennedy Center',
    image: '/kennedy.webp',
    description:
      'A refined cultural showcase honoring performing arts, symphonies, and live theater in Washington, D.C. Clean editorial pacing lets archival imagery and event schedules take center stage.',
    tags: ['Editorial UI', 'Typography', 'Accessibility'],
  },
  {
    id: 'royal-opera',
    year: '2016-ONGOING',
    title: 'Royal Opera Of Wallonia',
    image: '/opera.webp',
    description:
      'A dramatic digital stage pairing bold crimson accents with cinematic production photography for the historic opera house. Designed to make exploring seasons and booking seats effortless on every device.',
    tags: ['Visual Design', 'Three.js', 'Performance'],
  },
]

const MENU_LINKS = [
  { label: 'Home', target: '#section-1' },
  { label: 'Selected Work', target: '#section-2' },
  { label: 'Contact', target: '#section-3' },
]

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [selectedProject, setSelectedProject] = useState(null)
  const progressBarRef = useRef(null)

  const scrollToSection = (selector) => {
    setIsMenuOpen(false)
    const target = document.querySelector(selector)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  useEffect(() => {
    let rafId = 0

    const updateProgress = () => {
      rafId = 0
      const scrollTop = window.scrollY
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight
      const progress = maxScroll > 0 ? Math.min(1, Math.max(0, scrollTop / maxScroll)) : 0
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${progress})`
      }
    }

    const handleScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress)
      }
    }

    updateProgress()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll, { passive: true })

    return () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId)
      }
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [])

  useEffect(() => {
    if (!isMenuOpen && !selectedProject) {
      return
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        if (isMenuOpen) {
          setIsMenuOpen(false)
        } else if (selectedProject) {
          setSelectedProject(null)
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isMenuOpen, selectedProject])

  return (
    <>
      <div className="scroll-progress" aria-hidden="true">
        <div ref={progressBarRef} className="scroll-progress__bar" />
      </div>

      <CustomCursor />

      <main data-active-project={selectedProject?.id || ''}>
        <div className='images'>
          {PROJECTS.map((project) => (
            <img
              key={project.id}
              id={project.id}
              src={project.image}
              alt={project.title}
            />
          ))}
        </div>

        <Canvas
          id="canvas-elem"
          style={{
            width: '100%',
            height: '100dvh',
            position: 'fixed',
            inset: 0,
            zIndex: 1,
            pointerEvents: 'none',
          }}
        >
          <Dog activeProjectId={selectedProject?.id ?? null} />
        </Canvas>
        <LoadingScreen />

        <section id="section-1">
          <nav>
            <div className='nav-elem'>
              <svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 401.23099 116.838">
                <path d="M97.9212,84.4793c0-13.21301-7.2132-23.3924-25.54961-23.3924h-19.6172v46.7851h19.6172c18.3364,0,25.54961-10.1797,25.54961-23.3927Zm-13.3478,0c0,9.2356-5.1908,12.6737-12.404,12.6737h-6.6739v-25.3474h6.6739c7.2132,0,12.404,3.4381,12.404,12.6737Z"></path>
                <path d="M100.972,107.872h37.078v-10.6516h-24.33701v-8.0222h21.37v-10.112h-21.37v-7.348h23.73v-10.6513h-36.47099v46.7851Z"></path>
                <path d="M181.211,77.3335c0-11.7973-7.55-16.2466-19.28-16.2466h-20.29199v46.7851h12.741v-14.2919h7.55099c11.73,0,19.28-4.4493,19.28-16.2466Zm-13.213,0c0,4.5841-2.157,6.47169-7.34801,6.47169h-6.26999v-12.9434h6.26999c5.19101,0,7.34801,1.8876,7.34801,6.4717Z"></path>
                <path d="M182.601,72.0079h14.76401v35.86411h12.741v-35.86411h14.763v-10.921h-42.26801v10.921Z"></path>
                <path d="M219.575,101.66c0,4.23399,3.427,7.661,7.661,7.661,4.233,0,7.694-3.427,7.694-7.661,0-4.23331-3.461-7.69421-7.694-7.69421-4.23399,0-7.661,3.4609-7.661,7.69421Zm1.478,0c0-3.4941,2.755-6.35011,6.183-6.35011,3.427,0,6.216,2.856,6.216,6.35011,0,3.495-2.789,6.31699-6.216,6.31699-3.42799,0-6.183-2.822-6.183-6.31699Zm2.58701,3.797h2.42v-2.621h1.377l1.44501,2.621h2.621l-1.74701-3.091c.806-.336,1.41101-1.243,1.41101-2.251,0-1.781-1.14201-2.6211-3.091-2.6211h-4.436v7.9631Zm5.07401-5.309c0,.639-.403,.908-1.17601,.908h-1.478v-1.6804h1.478c.77301,0,1.17601,.2016,1.17601,.7724Z"></path>
                <path d="M48.0438,24.4527C48.0438,11.1965,40.807,.98386,22.4106,.98386H2.72925V47.9216H22.4106c18.3964,0,25.6332-10.2127,25.6332-23.4689Zm-13.3915,0c0,9.2658-5.2078,12.7152-12.4446,12.7152h-6.6957V11.7376h6.6957c7.2368,0,12.4446,3.4493,12.4446,12.7151Z"></path>
                <path d="M99.8921,24.4527C99.8921,9.84386,90.8292,.17226,75.2734,.17226s-24.6186,9.6716-24.6186,24.28044,9.0629,24.2805,24.6186,24.2805,24.6187-9.6716,24.6187-24.2805Zm-13.4591,0c0,7.8455-4.2609,13.5944-11.1596,13.5944s-11.1595-5.7489-11.1595-13.5944,4.2609-13.5943,11.1595-13.5943,11.1596,5.7488,11.1596,13.5943Z"></path>
                <path d="M175.40601,48.7332c12.715,0,20.696-5.9517,20.696-15.4205,0-7.7102-5.073-11.7006-12.98601-13.3238l-10.145-2.0966c-4.058-.8116-5.27499-2.0967-5.27499-4.1933,0-2.2996,2.367-4.1933,6.62801-4.1933,4.73399,0,8.183,2.029,8.52199,6.2899h12.57901c0-11.22716-9.468-15.62334-21.16901-15.62334-11.22699,0-19.411,5.61359-19.411,14.74414,0,7.7102,5.073,11.7006,12.98599,13.3238l10.145,2.0967c4.058,.8116,5.27501,2.0966,5.27501,4.1932,0,2.9759-2.908,4.6668-7.507,4.6668-5.20801,0-8.99501-2.7054-9.26601-7.575h-12.58c.27101,10.5508,7.44,17.1113,21.50801,17.1113Z"></path>
                <path d="M196.80901,11.9405h14.812V47.9216h12.782V11.9405h14.812V.98386h-42.40599V11.9405Z"></path>
                <path d="M263.302,48.7332c13.59399,0,21.16901-6.1547,21.16901-20.4254V.98386h-12.78302V28.3078c0,6.29-3.17899,9.5364-8.38599,9.5364-5.276,0-8.455-3.2464-8.455-9.5364V.98386h-12.782V28.3078c0,14.2707,7.575,20.4254,21.237,20.4254Z"></path>
                <path d="M332.995,24.4527c0-13.2562-7.237-23.46884-25.633-23.46884h-19.68201V47.9216h19.68201c18.396,0,25.633-10.2127,25.633-23.4689Zm-13.39099,0c0,9.2658-5.20801,12.7152-12.44501,12.7152h-6.69598V11.7376h6.69598c7.237,0,12.44501,3.4493,12.44501,12.7151Z"></path>
                <path d="M335.90399,47.9216h12.78302V.98386h-12.78302V47.9216Z"></path>
                <path d="M401.23099,24.4527c0-14.60884-9.06299-24.28044-24.61899-24.28044s-24.61899,9.6716-24.61899,24.28044,9.06299,24.2805,24.61899,24.2805,24.61899-9.6716,24.61899-24.2805Zm-13.45999,0c0,7.8455-4.26001,13.5944-11.159,13.5944s-11.16-5.7489-11.16-13.5944,4.26102-13.5943,11.16-13.5943,11.159,5.7488,11.159,13.5943Z"></path>
                <path d="M128.905,30.638h10.41501c-1.21701,4.802-5.74901,7.5074-11.22701,7.5074-7.169,0-11.904-5.2754-11.904-13.8649,0-7.8455,4.32899-13.5944,11.769-13.5944,4.464,0,8.31899,1.8938,9.40099,6.1547h13.59401c-1.48801-10.68614-10.88901-16.8408-23.26601-16.8408-15.758,0-24.95699,9.67161-24.95699,24.2805,0,14.6765,9.46899,24.2805,22.184,24.2805,7.237,0,11.76801-2.7054,14.88-6.5605v5.7489h11.29399V21.3046h-22.183v9.3334Z"></path>
                <path d="M30.4351,61.1758h-10.4155L0,116.838H10.3479L30.4351,61.1758Z"></path>
              </svg>
            </div>
            <button
              type='button'
              className='nav-elem nav-btn'
              data-cursor='Explore'
              onClick={() => scrollToSection('#section-2')}
            >
              <i className="ri-arrow-right-s-line"></i> Show Reel
            </button>
            <button
              type='button'
              className='nav-elem nav-btn'
              aria-label='Open menu'
              aria-expanded={isMenuOpen}
              data-cursor='Menu'
              onClick={() => setIsMenuOpen(true)}
            >
              <i className="ri-menu-3-line"></i>
            </button>
          </nav>

          <div className='middle'>
            <div className='left'>
              <h1>We <br/>Make<br/>Great<br/> Products</h1>
            </div>
            <div className='right'></div>
          </div>

          <div className='bottom'>
            <div className='left'></div>
            <div className='right'>
              <p>
                Dogstudio is a multidisciplinary<br/>
                creative studio at the intersection<br/>
                of art, design and technology.
              </p>
            </div>
          </div>
          <div className="first-line"></div>
          <div className='second-line'></div>
        </section>

        <section id="section-2">
          <div className='titles'>
            {PROJECTS.map((project) => (
              <div
                key={project.id}
                className={`title${selectedProject?.id === project.id ? ' title--selected' : ''}`}
                img-title={project.id}
                role='button'
                tabIndex={0}
                onClick={() => setSelectedProject(project)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault()
                    setSelectedProject(project)
                  }
                }}
              >
                <small>{project.year}</small>
                <h1>{project.title}</h1>
              </div>
            ))}
          </div>
        </section>

        <section id="section-3">
          <div className='closing-cta'>
            <p className='closing-cta__eyebrow'>Have a project in mind?</p>
            <h2 className='closing-cta__headline'>
              Let&apos;s make something unforgettable.
            </h2>
            <div className='closing-cta__actions'>
              <a
                className='cta-pill cta-pill--primary'
                href='mailto:hello@example.com'
                data-cursor='Say Hi'
              >
                Get in Touch <span aria-hidden='true'>&rarr;</span>
              </a>
              <button
                type='button'
                className='cta-pill cta-pill--secondary'
                data-cursor='Top'
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              >
                Back to Top <span aria-hidden='true'>&uarr;</span>
              </button>
            </div>
          </div>

          <footer className='site-footer'>
            <p className='site-footer__credit'>
              &copy; 2026 &middot; Built with React, Three.js &amp; GSAP
            </p>
            <nav className='site-footer__links' aria-label='Footer'>
              <a
                href='https://github.com'
                target='_blank'
                rel='noreferrer'
                data-cursor='Open'
              >
                GitHub
              </a>
              <a
                href='https://linkedin.com'
                target='_blank'
                rel='noreferrer'
                data-cursor='Open'
              >
                LinkedIn
              </a>
              <a
                href='mailto:hello@example.com'
                data-cursor='Email'
              >
                Email
              </a>
            </nav>
            <p className='site-footer__note'>Not affiliated with Dogstudio.</p>
          </footer>
        </section>
      </main>

      {isMenuOpen && (
        <div
          className='menu-overlay'
          role='dialog'
          aria-modal='true'
          aria-label='Site navigation'
        >
          <div className='menu-overlay__top'>
            <span className='menu-overlay__brand'>Navigation</span>
            <button
              type='button'
              className='menu-overlay__close'
              aria-label='Close menu'
              data-cursor='Close'
              onClick={() => setIsMenuOpen(false)}
            >
              <i className='ri-close-line'></i>
            </button>
          </div>
          <nav className='menu-overlay__nav' aria-label='Overlay navigation'>
            {MENU_LINKS.map((item, idx) => (
              <button
                key={item.target}
                type='button'
                className='menu-overlay__link'
                data-cursor='Go'
                onClick={() => scrollToSection(item.target)}
              >
                <span className='menu-overlay__index'>0{idx + 1}</span>
                <span>{item.label}</span>
              </button>
            ))}
          </nav>
        </div>
      )}

      {selectedProject && (
        <>
          <div
            className='project-drawer-backdrop'
            aria-hidden='true'
            onClick={() => setSelectedProject(null)}
          />
          <aside
            className='project-drawer'
            role='dialog'
            aria-modal='true'
            aria-label={`${selectedProject.title} case study`}
          >
            <div>
              <div className='project-drawer__header'>
                <span className='project-drawer__year'>{selectedProject.year}</span>
                <button
                  type='button'
                  className='project-drawer__close'
                  aria-label='Close case study'
                  data-cursor='Close'
                  onClick={() => setSelectedProject(null)}
                >
                  <i className='ri-close-line'></i>
                </button>
              </div>
              <h2 className='project-drawer__title'>{selectedProject.title}</h2>
              <div className='project-drawer__media'>
                <img src={selectedProject.image} alt={selectedProject.title} />
              </div>
              <p className='project-drawer__description'>{selectedProject.description}</p>
            </div>

            <div className='project-drawer__tags' aria-label='Project roles and technologies'>
              {selectedProject.tags.map((tag) => (
                <span key={tag} className='project-drawer__tag'>
                  {tag}
                </span>
              ))}
            </div>
          </aside>
        </>
      )}
    </>
  )
}

export default App
