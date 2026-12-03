import { useEffect, useRef, useState } from 'react'
import background from '../assets/Background1.png'
import face from '../assets/face.png'

// Délai entre le changement du titre et le changement de page (ms)
const NEXT_PAGE_DELAY = 1000

// Décor commun à toutes les pages du jeu : image de fond, titres h2 et visage.
// Les images à modal propres à chaque page sont passées en children.
// nextPath : page affichée après un clic sur le visage (aucune si absent).
function GamePage({ className = '', nextPath, children }) {
  const [title, setTitle] = useState('Trouve la reference intrue')
  const timeoutRef = useRef(null)

  // Annule le changement de page prévu si on quitte la page avant
  useEffect(() => () => clearTimeout(timeoutRef.current), [])

  const handleFaceClick = () => {
    if (!nextPath || timeoutRef.current) return
    setTitle('C’est parti !')
    timeoutRef.current = setTimeout(() => {
      window.location.hash = nextPath
    }, NEXT_PAGE_DELAY)
  }

  return (
    <section
      className={`about-page ${className}`.trim()}
      style={{ backgroundImage: `url(${background})` }}
    >
      <h2>{title}</h2>
      <h2 className="date">Annee 2006-2016</h2>

      {children}

      <button
        type="button"
        className="about-face"
        onClick={handleFaceClick}
        aria-label="Aller à la page suivante"
      >
        <img src={face} alt="" />
      </button>
    </section>
  )
}

export default GamePage
