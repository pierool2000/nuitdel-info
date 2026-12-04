import { useEffect, useLayoutEffect, useRef, useState } from 'react'

// Espace entre l'image et la modal, et marge minimale avec le bord de la page (px)
const GAP = 16
const EDGE_MARGIN = 16

// Adresse de l'API : le texte de l'image « art-3 » est lu sur GET /api/arts/art-3,
// qui doit répondre { "text": "..." }
const API_URL = '/api/arts'

// Image cliquable : au clic, ouvre une modal et appelle l'API pour obtenir son texte.
// La modal est placée à droite de l'image (ou à gauche s'il n'y a pas assez de place).
// name : identifiant envoyé à l'API ; image : source de l'image ;
// className : classe ajoutée (pour la placer en CSS) ;
// position : top/right/bottom/left/width en % de l'image de fond (optionnel, sinon en CSS).
// url : si présent, le clic ouvre ce lien dans un nouvel onglet au lieu de la modal.
// onAction : si présent, le clic appelle cette fonction au lieu d'ouvrir la modal.
// text : texte affiché dans la modal (vient de ART_TEXTS dans GamePage.jsx).
function InfoLogo({ name, image, className = '', position, url, onAction, text }) {
  const [isModalOpen, setIsModalOpen] = useState(false)
  // Côté où s'affiche la modal par rapport à l'image : 'right' ou 'left'
  const [side, setSide] = useState('right')
  // Texte affiché dans la modal : celui donné en prop (ou, si l'appel API
  // est réactivé, celui renvoyé par l'API)
  const [coucou, setCoucou] = useState(text ?? '')
  // 'loading' | 'done' | 'error'
  const [status, setStatus] = useState('done')

  // Met à jour le texte si la prop change
  useEffect(() => {
    setCoucou(text ?? '')
  }, [text])

  const anchorRef = useRef(null)
  const modalRef = useRef(null)

  // Appel API à chaque ouverture de la modal
//   useEffect(() => {
//     if (!isModalOpen) return
//     const controller = new AbortController()
//     setStatus('loading')

//     fetch(`${API_URL}/${encodeURIComponent(name)}`, { signal: controller.signal })
//       .then((res) => {
//         if (!res.ok) throw new Error(`HTTP ${res.status}`)
//         return res.json()
//       })
//       .then((data) => {
//         setCoucou(data.text)
//         setStatus('done')
//       })
//       .catch((err) => {
//         if (err.name === 'AbortError') return
//         console.error(`Erreur API pour ${name} :`, err)
//         setStatus('error')
//       })

//     // Annule l'appel si la modal est fermée avant la réponse
//     return () => controller.abort()
//   }, [isModalOpen, name])

  // Les mesures (offsetLeft, clientWidth...) sont dans le repère de la page,
  // donc elles restent justes quand la page est pivotée sur mobile.
  useLayoutEffect(() => {
    if (!isModalOpen) return

    const updateSide = () => {
      const anchor = anchorRef.current
      const modal = modalRef.current
      const page = anchor?.closest('.about-page')
      if (!anchor || !modal || !page) return

      // Position de l'image dans la page (et pas seulement dans la scène)
      let anchorLeft = 0
      for (let el = anchor; el && el !== page; el = el.offsetParent) {
        anchorLeft += el.offsetLeft
      }

      const anchorRight = anchorLeft + anchor.offsetWidth
      const spaceRight = page.clientWidth - anchorRight - GAP - EDGE_MARGIN
      const spaceLeft = anchorLeft - GAP - EDGE_MARGIN
      const fitsRight = modal.offsetWidth <= spaceRight

      setSide(fitsRight || spaceRight >= spaceLeft ? 'right' : 'left')
    }

    updateSide()
    window.addEventListener('resize', updateSide)
    return () => window.removeEventListener('resize', updateSide)
  }, [isModalOpen, coucou, status])

  // Fermer la modal avec la touche Échap
  useEffect(() => {
    if (!isModalOpen) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setIsModalOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isModalOpen])

  // Image avec lien : simple lien vers l'URL, sans modal ni appel API
  if (url) {
    return (
      <div className={`art-item ${className}`.trim()} style={position}>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="art-item-button"
          aria-label={`Ouvrir le lien de ${name} dans un nouvel onglet`}
        >
          <img src={image} alt="" />
        </a>
      </div>
    )
  }

  // Image avec action : le clic lance l'action, sans modal ni appel API
  if (onAction) {
    return (
      <div className={`art-item ${className}`.trim()} style={position}>
        <button
          type="button"
          className="art-item-button"
          onClick={onAction}
          aria-label={`Action de ${name}`}
        >
          <img src={image} alt="" />
        </button>
      </div>
    )
  }

  return (
    <>
      {isModalOpen && (
        <div className="modal-backdrop" onClick={() => setIsModalOpen(false)} />
      )}

      <div
        ref={anchorRef}
        className={`art-item ${className} ${isModalOpen ? 'art-item--open' : ''}`.trim()}
        style={position}
      >
        <button
          type="button"
		  className={`art-item-button button-art-item-${className}`}
          onClick={() => setIsModalOpen((open) => !open)}
          aria-label={`Ouvrir les informations de ${name}`}
          aria-expanded={isModalOpen}
        >
          <img src={image} alt="" />
        </button>

        {isModalOpen && (
          <div
            ref={modalRef}
            className={`modal modal--${side}`}
            role="dialog"
            aria-label="Informations"
            aria-busy={status === 'loading'}
          >
            <button
              type="button"
              className="modal-close"
              onClick={() => setIsModalOpen(false)}
              aria-label="Fermer"
            >
              ×
            </button>
            <p className="modal-text">
              {status === 'loading' && 'Chargement…'}
              {status === 'error' && 'Impossible de charger le texte.'}
              {status === 'done' && (coucou || `Pas encore de texte pour ${name}.`)}
            </p>
          </div>
        )}
      </div>
    </>
  )
}

export default InfoLogo
