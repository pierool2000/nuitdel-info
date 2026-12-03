import { useEffect, useLayoutEffect, useRef, useState } from 'react'

// Espace entre le logo et la modal, et marge minimale avec le bord de la page (px)
const GAP = 16
const EDGE_MARGIN = 16

// Image cliquable qui ouvre une modal avec un texte, placée à droite de l'image
// (ou à gauche s'il n'y a pas assez de place).
// image : source de l'image ; position : top/right/bottom/left/width en % de la page.
function InfoLogo({ image, text, position }) {
  const [isModalOpen, setIsModalOpen] = useState(false)
  // Côté où s'affiche la modal par rapport au logo : 'right' ou 'left'
  const [side, setSide] = useState('right')

  const anchorRef = useRef(null)
  const modalRef = useRef(null)

  // Les mesures (offsetLeft, clientWidth...) sont dans le repère de la page,
  // donc elles restent justes quand la page est pivotée sur mobile.
  useLayoutEffect(() => {
    if (!isModalOpen) return

    const updateSide = () => {
      const anchor = anchorRef.current
      const modal = modalRef.current
      const page = anchor?.offsetParent
      if (!anchor || !modal || !page) return

      const anchorRight = anchor.offsetLeft + anchor.offsetWidth
      const spaceRight = page.clientWidth - anchorRight - GAP - EDGE_MARGIN
      const spaceLeft = anchor.offsetLeft - GAP - EDGE_MARGIN
      const fitsRight = modal.offsetWidth <= spaceRight

      setSide(fitsRight || spaceRight >= spaceLeft ? 'right' : 'left')
    }

    updateSide()
    window.addEventListener('resize', updateSide)
    return () => window.removeEventListener('resize', updateSide)
  }, [isModalOpen, text])

  // Fermer la modal avec la touche Échap
  useEffect(() => {
    if (!isModalOpen) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setIsModalOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isModalOpen])

  return (
    <>
      {isModalOpen && (
        <div className="modal-backdrop" onClick={() => setIsModalOpen(false)} />
      )}

      <div ref={anchorRef} className="about-logo" style={position}>
        <button
          type="button"
          className="about-logo-button"
          onClick={() => setIsModalOpen((open) => !open)}
          aria-label="Ouvrir les informations"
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
          >
            <button
              type="button"
              className="modal-close"
              onClick={() => setIsModalOpen(false)}
              aria-label="Fermer"
            >
              ×
            </button>
            <p className="modal-text">{text}</p>
          </div>
        )}
      </div>
    </>
  )
}

export default InfoLogo
