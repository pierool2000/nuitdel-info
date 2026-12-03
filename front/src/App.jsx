import { useEffect, useState } from 'react'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import './App.css'

const routes = {
  '/': { label: 'Accueil', component: Home },
  '/about': { label: 'À propos', component: About },
}

function getPath() {
  const path = window.location.hash.replace(/^#/, '') || '/'
  return routes[path] ? path : '/'
}

function App() {
  const [path, setPath] = useState(getPath)

  useEffect(() => {
    const onHashChange = () => setPath(getPath())
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const Page = routes[path].component

  return (
    <>
      {path !== '/about' && (
        <nav className="nav">
          {Object.entries(routes).map(([to, { label }]) => (
            <a
              key={to}
              href={`#${to}`}
              className={to === path ? 'active' : undefined}
            >
              {label}
            </a>
          ))}
        </nav>
      )}
      <main>
        <Page />
      </main>
    </>
  )
}

export default App
