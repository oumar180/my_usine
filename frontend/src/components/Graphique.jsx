import React, { useState } from 'react';
import { jourCourt, jourLong, n } from '../format';

const L = 720, H = 240, G = 58, D = 8, HAUT = 20, BAS = 28;
const SERIES = [['production', 'Production'], ['ventes', 'Ventes']];

const pas = (max) => {
  const brut = max / 4;
  const p = 10 ** Math.floor(Math.log10(brut));
  return Math.max(1, [1, 2, 5, 10].find((m) => m * p >= brut) * p);
};

const barre = (x, y, l, base) => {
  const r = Math.min(4, l / 2, base - y);
  return `M${x},${base}V${y + r}Q${x},${y} ${x + r},${y}H${x + l - r}Q${x + l},${y} ${x + l},${y + r}V${base}Z`;
};

/** Production et ventes des derniers jours saisis. */
export default function Graphique({ jours }) {
  const [actif, setActif] = useState(null);
  const p = pas(Math.max(1, ...jours.flatMap((j) => [j.production ?? 0, j.ventes ?? 0])));
  const max = Math.max(p, p * Math.ceil(Math.max(...jours.flatMap((j) => [j.production ?? 0, j.ventes ?? 0])) / p));
  const base = H - BAS;
  const y = (v) => base - ((v ?? 0) / max) * (base - HAUT);
  const bande = (L - G - D) / jours.length;
  const l = Math.min(16, bande * 0.36);
  const reperes = Array.from({ length: Math.round(max / p) + 1 }, (_, i) => i * p);
  const choisi = jours[actif];

  return (
    <figure className="graphique">
      <figcaption>
        <span className="legende">
          {SERIES.map(([c, titre]) => <span key={c}><i className={c} />{titre}</span>)}
        </span>
        <span className="lecture" aria-live="polite">
          {choisi && `${jourLong(choisi.date)} : ${n(choisi.production)} produits, ${n(choisi.ventes)} vendus`}
        </span>
      </figcaption>
      <svg viewBox={`0 0 ${L} ${H}`} role="group" aria-label="Production et ventes par jour, en sachets">
        {reperes.map((v) => (
          <g key={v}>
            <line x1={G} x2={L - D} y1={y(v)} y2={y(v)} className="grille" />
            <text x={G - 8} y={y(v) + 4} textAnchor="end">{n(v)}</text>
          </g>
        ))}
        {jours.map((j, i) => {
          const centre = G + bande * (i + 0.5);
          return (
            <g
              key={j.date}
              tabIndex={0}
              role="img"
              aria-label={`${jourLong(j.date)} : ${n(j.production)} produits, ${n(j.ventes)} vendus`}
              className={actif === null || actif === i ? '' : 'attenue'}
              onPointerEnter={() => setActif(i)}
              onPointerLeave={() => setActif(null)}
              onFocus={() => setActif(i)}
              onBlur={() => setActif(null)}
            >
              <rect x={centre - bande / 2} y={0} width={bande} height={H} fill="transparent" />
              {j.production > 0 && <path className="production" d={barre(centre - l - 1, y(j.production), l, base)} />}
              {j.ventes > 0 && <path className="ventes" d={barre(centre + 1, y(j.ventes), l, base)} />}
              {(jours.length - 1 - i) % 3 === 0 && (
                <text x={centre} y={H - 8} textAnchor="middle">{jourCourt(j.date)}</text>
              )}
            </g>
          );
        })}
      </svg>
    </figure>
  );
}
