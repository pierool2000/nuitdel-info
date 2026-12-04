import { useEffect, useRef } from 'react'

// Page qui affiche seulement une image de fond (même cadrage que GamePage).
// Un appui n'importe où sur l'écran, ou une touche du clavier, passe à nextPath.
function SkipPage({ background, nextPath, label = 'Continuer' }) {
  const hasSkippedRef = useRef(false)

  const skip = () => {
    if (hasSkippedRef.current) return
    hasSkippedRef.current = true
    window.location.hash = nextPath
  }

  // N'importe quelle touche du clavier passe aussi à la suite
  useEffect(() => {
    const onKeyDown = () => skip()
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  })

  return (
    <section
      className="about-page skip-page"
      onClick={skip}
      role="button"
      tabIndex={0}
      aria-label={label}
    >
      <div className="game-stage-frame">
        <div
          className="game-stage"
          style={{ backgroundImage: `url(${background})` }}
        />
      </div>
    </section>
  )
}

export default SkipPage
