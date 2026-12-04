import { useEffect, useRef, useState } from 'react'
import face from '../assets/face.png'
import InfoLogo from './InfoLogo.jsx'


// Toutes les images src/assets/art-*.png, chargées automatiquement par Vite.
// Pour ajouter une image, il suffit de déposer un fichier art-15.png dans assets.
const artModules = import.meta.glob('../assets/art-*.png', {
  eager: true,
  import: 'default',
})

// [{ name: 'art-1', src: '/assets/art-1.png' }, ...] triés par numéro
const arts = Object.entries(artModules)
  .map(([path, src]) => ({
    name: path.split('/').pop().replace(/\.png$/, ''),
    src,
  }))
  .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }))

// Texte affiché dans la modal de chaque image.
// Clé = nom du fichier sans .png. Une image absente d'ici affiche un texte par défaut.
const ART_TEXTS = {
  'art-2': 'Texte de art-2 : à remplacer.',
  'art-3': '2021: Teletravail se developpe suite au Covid (coming soon)',
  'art-4': '2006: Popularisation du remote social computing',
  'art-5': '2006: Oui',
  'art-6': 'Texte de art-6 : à remplacer.',
  'art-7': '2008: Lancement du plus grand navigateur',
  'art-11': '2009: Developpement du cloud, optimisation du stockage dans les ordinateurs et portables',
  'art-12': '2011: Un genie megalomane nous a quitte',
  'art-13': '2016: L\'IA bat le champion du jeu de Go',
  'art-15': '2012: Pas la fin du monde, mais l\'USB3',
  'art-16': 'Texte de art-16 : à remplacer.',
  'art-22': 'Vous la voyez de quelle couleur ?',
}

// Images qui ouvrent un lien (nouvel onglet) au lieu de la modal.
// Clé = nom du fichier sans .png. URL provisoire : remplace-la par la bonne.
const ART_LINKS = {
  'art-6': 'https://www.youtube.com/watch?v=xvFZjo5PgG0',
}

// Toutes les images de fond possibles : chaque .png de assets, par nom sans .png
// (ex. 'Background1', 'World1Cadre').
const backgrounds = Object.fromEntries(
  Object.entries(
    import.meta.glob('../assets/*.png', { eager: true, import: 'default' }),
  ).map(([path, src]) => [path.split('/').pop().replace(/\.png$/, ''), src]),
)

// Fond affiché à l'arrivée sur la page
const DEFAULT_BACKGROUND = 'Background1'

// Action qui change l'image de fond. Le nom est celui du fichier sans .png.
function change_background(name) {
  return ({ setBackground }) => setBackground(name)
}

// Images qui lancent une action au clic au lieu d'ouvrir la modal.
// Clé = nom du fichier sans .png.
const ACTIONS = {
  'art-16': change_background('World1Cadre'),
}
// Délai entre le changement du titre et le changement de page (ms)
const NEXT_PAGE_DELAY = 1000

// Décor commun à toutes les pages du jeu : image de fond, titres h2, visage
// et images art-*.png (chacune ouvre une modal dont le texte vient de l'API).
// Les images à modal propres à une seule page sont passées en children.
// nextPath : page affichée après un clic sur le visage (aucune si absent).
// background : image de fond de départ (import d'une image). Sinon DEFAULT_BACKGROUND.
function GamePage({ className = '', nextPath, background: initialBackground, children }) {
  const [title, setTitle] = useState('Trouve la reference intrue')
  // Image de fond affichée (modifiable par les ACTIONS)
  const [background, setBackgroundSrc] = useState(
    initialBackground ?? backgrounds[DEFAULT_BACKGROUND],
  )
  // Proportions (largeur / hauteur) de l'image de fond, lues sur l'image elle-même
  const [bgRatio, setBgRatio] = useState(null)
  const timeoutRef = useRef(null)

  // Change le fond par nom de fichier sans .png (ex. 'World1Cadre')
  const setBackground = (name) => {
    if (!backgrounds[name]) {
      console.warn(`Image de fond introuvable : ${name}.png`)
      return
    }
    setBackgroundSrc(backgrounds[name])
  }

  // Relit les proportions à chaque changement d'image de fond
  useEffect(() => {
    let cancelled = false
    const img = new Image()
    img.onload = () => {
      if (!cancelled) setBgRatio(img.naturalWidth / img.naturalHeight)
    }
    img.src = background
    return () => {
      cancelled = true
    }
  }, [background])

  // Ce que les ACTIONS peuvent modifier sur la page
  const pageControls = { setBackground }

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
    <section className={`about-page ${className}`.trim()}>
      {/* Scène : zone qui a exactement la taille et la position de l'image de fond.
          Les % (left, top, width...) des images art-* sont calculés sur elle. */}
      <div className="game-stage-frame">
        <div
          className="game-stage"
          style={{
            backgroundImage: `url(${background})`,
            ...(bgRatio && { '--bg-ratio': bgRatio }),
          }}
        >
          {arts.map(({ name, src }) => (
            <InfoLogo
              key={name}
              name={name}
              image={src}
              className={name}
              text={ART_TEXTS[name]}
              url={ART_LINKS[name]}
              onAction={ACTIONS[name] && (() => ACTIONS[name](pageControls))}
            />
          ))}

          {children}
        </div>
      </div>

      <h2>{title}</h2>
      <h2 className="date">Annee 2006-2016</h2>
      {/* Zone cliquable invisible : même effet qu'un clic sur le visage */}
      <button
        type="button"
        onClick={handleFaceClick}
        aria-label="Aller à la page suivante"
        style={{
          position: 'absolute',
          top: '65%',
          left: '78%',
          width: '1%',
          height: '12%',
          zIndex: 5,
          padding: 0,
          border: 'none',
          background: 'transparent',
          cursor: 'pointer',
        }}
      ></button>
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
