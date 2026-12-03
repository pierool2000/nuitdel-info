import { useState } from 'react'
import GamePage from '../components/GamePage.jsx'
import InfoLogo from '../components/InfoLogo.jsx'

// Image provisoire : remplace-la par l'image propre à cette page
const greenImage = '/vite.svg'

function Green() {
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
    <GamePage className="about-page--green">
      {/* Images à modal propres à cette page */}
      <InfoLogo
        image={greenImage}
        text={coucou}
        position={{ right: '20%', bottom: '60%', width: '5%' }}
      />
    </GamePage>
  )
}

export default Green
