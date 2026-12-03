import { useState } from 'react'
import reactLogo from '../assets/react.svg'
import GamePage from '../components/GamePage.jsx'
import InfoLogo from '../components/InfoLogo.jsx'

function About() {
  // Texte affiché dans la modal (sera rempli par l'appel API)
  const [coucou, setCoucou] = useState('Texte provisoire en attendant l’API.')

  // Appel API désactivé pour l'instant
  // useEffect(() => {
  //   fetch('/api/coucou')
  //     .then((res) => res.json())
  //     .then((data) => setCoucou(data.text))
  //     .catch((err) => console.error('Erreur API :', err))
  // }, [])

  return (
    <GamePage nextPath="/green">
      {/* Images à modal propres à cette page */}
      <InfoLogo
        image={reactLogo}
        text={coucou}
        position={{ right: '70%', bottom: '83%', width: '5%' }}
      />
    </GamePage>
  )
}

export default About
