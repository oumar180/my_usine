import React from 'react';
import { fg, jourCourt, n } from '../format';
import ExportCSV from './ExportCSV';

export default function Historique({ jours, corriger }) {
  return (
    <section className="carte">
      <div className="titre-actions">
        <h2>Historique</h2>
        <ExportCSV jours={jours} />
      </div>
      {!jours.length && <p className="vide">Aucune journée enregistrée.</p>}
      {jours.length > 0 && (
        <div className="defile">
          <table>
            <thead>
              <tr>
                {['Date', 'Production', 'Ventes', 'Chiffre d’affaires', 'Dépenses', 'Stock'].map((t) => (
                  <th key={t} scope="col">{t}</th>
                ))}
                <th><span className="cache">Action</span></th>
              </tr>
            </thead>
            <tbody>
              {[...jours].reverse().map((j) => (
                <tr key={j.date}>
                  <th scope="row">{jourCourt(j.date)} {j.date.slice(0, 4)}</th>
                  <td>{n(j.production)}</td>
                  <td>{n(j.ventes)}</td>
                  <td>{fg(j.chiffre_affaires)}</td>
                  <td>{fg(j.depenses)}</td>
                  <td>{n(j.stock)}</td>
                  <td>
                    <button onClick={() => corriger(j.date)} aria-label={`Corriger le ${jourCourt(j.date)}`}>
                      Corriger
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
