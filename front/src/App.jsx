import { useEffect, useRef, useState } from 'react'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Green from './pages/Green.jsx'
import './App.css'

// fullscreen : page plein écran, sans barre de navigation
const routes = {
  '/': { label: 'Accueil', component: Home },
  '/about': { label: 'À propos', component: About, fullscreen: true },
  '/green': { label: 'Page verte', component: Green, fullscreen: true },
}

function getPath() {
  const path = window.location.hash.replace(/^#/, '') || '/'
  return routes[path] ? path : '/'
}

function App() {
  const [path, setPath] = useState(getPath)
  // Page en train de partir (animée vers la gauche), ou null
  const [leavingPath, setLeavingPath] = useState(null)
  const pathRef = useRef(path)

  useEffect(() => {
    const onHashChange = () => {
      const next = getPath()
      if (next === pathRef.current) return
      setLeavingPath(pathRef.current)
      pathRef.current = next
      setPath(next)
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const renderPage = (pagePath, isLeaving) => {
    const { component: Page, fullscreen } = routes[pagePath]
    const classes = [
      'page-slide',
      isLeaving ? 'page-slide--leave' : 'page-slide--enter',
      fullscreen ? 'page-slide--fullscreen' : 'page-slide--centered',
    ].join(' ')

    return (
      <div
        key={pagePath}
        className={classes}
        aria-hidden={isLeaving || undefined}
        onAnimationEnd={(e) => {
          // Ignore les animations des éléments à l'intérieur de la page
          if (isLeaving && e.target === e.currentTarget) setLeavingPath(null)
        }}
      >
        {!fullscreen && (
          <nav className="nav">
            {Object.entries(routes).map(([to, { label }]) => (
              <a
                key={to}
                href={`#${to}`}
                className={to === pagePath ? 'active' : undefined}
              >
                {label}
              </a>
            ))}
          </nav>
        )}
        <Page />
      </div>
    )
  }

  return (
    <main>
      {leavingPath && leavingPath !== path && renderPage(leavingPath, true)}
      {renderPage(path, false)}
    </main>
  )
}

export default App
