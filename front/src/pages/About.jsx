import GamePage from '../components/GamePage.jsx'
import './About.css'

function About() {
  // Les images art-*.png et leurs modals sont gérées par GamePage.
  // Pour une image propre à cette page seulement, ajoute un <InfoLogo> en enfant.
  return <GamePage className="about-page--about" nextPath="/2" />
}

export default About
