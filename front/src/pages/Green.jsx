import { useState } from 'react'
import GamePage from '../components/GamePage.jsx'
import InfoLogo from '../components/InfoLogo.jsx'
import world from '../assets/World4_Empty.png'
import boss1 from '../assets/World4_Robot.png'
import boss2 from '../assets/World4_RobotDead.png'
import './Green.css'

// Image provisoire : remplace-la par l'image propre à cette page
const greenImage = '/vite.svg'

function Green() {
  // Le robot passe de boss1 (en vie) à boss2 (mort) quand on clique dessus
  const [isBossDead, setIsBossDead] = useState(false)

  return (
    <GamePage className="about-page--green" background={world}>
      {/* Robot : positionné en % du fond (voir Green.css) */}
      <button
        type="button"
		// style={"position: absolute; top: 20%; left: 20%;"}
        className={`green-boss ${isBossDead ? 'green-boss--dead' : ''}`.trim()}
        onClick={() => setIsBossDead(true)}
        disabled={isBossDead}
        aria-label={isBossDead ? 'Robot vaincu' : 'Attaquer le robot'}
      >
        <img src={isBossDead ? boss2 : boss1} alt="" />
      </button>

      {/* Images à modal propres à cette page */}
      <InfoLogo
        name="green-1"
        image={greenImage}
        position={{ right: '20%', bottom: '60%', width: '5%' }}
      />
      <h1 className="green-title">C'etait cense etre un combat
		
	  </h1>
      <h3 style={{ position: 'absolute', bottom: '10%' }} className="green-title">Designe par nos enfants de l'ecole</h3>

      <h3 style={{ position: 'absolute', bottom: '5%' }} className="green-title">
        fpochon - beastier - dgiraud - pclary - ahmadi - charmart - tdupre
      </h3>
    </GamePage>
  )
}

export default Green
