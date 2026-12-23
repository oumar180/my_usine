import React, { useEffect, useRef } from 'react';

export default function ConfirmModal({ open, onConfirm, onCancel }) {
  const ref = useRef(null);
  useEffect(() => {
    if (open) ref.current.showModal();
    else ref.current.close();
  }, [open]);

  return (
    <dialog ref={ref} onCancel={(e) => { e.preventDefault(); onCancel(); }} aria-labelledby="titre-confirmation">
      <h2 id="titre-confirmation">Tout effacer ?</h2>
      <p>Tout l’historique sera supprimé et les paramètres remis à zéro. C’est irréversible.</p>
      <div className="actions">
        <button onClick={onCancel} autoFocus>Annuler</button>
        <button className="danger" onClick={onConfirm}>Tout effacer</button>
      </div>
    </dialog>
  );
}
