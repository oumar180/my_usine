import { describe, expect, it } from 'vitest';
import { appliquerSaisie, dateLocale, lireEntier, totaux, versCSV } from './calculs';

const params = { stock_initial: 100, prix_sachet: 10 };
const saisie = (date, production, ventes, depenses = 0) => ({ date, production, ventes, depenses });

describe('appliquerSaisie', () => {
  it('part du stock initial le premier jour', () => {
    expect(appliquerSaisie([], saisie('2026-01-01', 50, 30, 5), params)).toEqual([
      { date: '2026-01-01', production: 50, ventes: 30, depenses: 5, invendus: 20, chiffre_affaires: 300, stock: 120 },
    ]);
  });

  it('reprend le dernier jour saisi même après une interruption', () => {
    const jours = [{ date: '2026-01-01', production: 50, ventes: 30, stock: 120 }];
    expect(appliquerSaisie(jours, saisie('2026-01-05', 10, 0), params)[0].stock).toBe(130);
  });

  it('répercute une correction sur les jours suivants', () => {
    const jours = [
      { date: '2026-01-02', production: 10, ventes: 5, chiffre_affaires: 50, stock: 125 },
      { date: '2026-01-01', production: 50, ventes: 30, chiffre_affaires: 300, stock: 120 },
    ];
    const lignes = appliquerSaisie(jours, saisie('2026-01-01', 60, 30), params);
    expect(lignes.map((l) => [l.date, l.stock])).toEqual([['2026-01-01', 130], ['2026-01-02', 135]]);
  });

  it("garde le prix d'origine en corrigeant un ancien jour", () => {
    const jours = [{ date: '2026-01-01', production: 50, ventes: 30, chiffre_affaires: 300, stock: 120 }];
    const [ligne] = appliquerSaisie(jours, saisie('2026-01-01', 50, 40), { ...params, prix_sachet: 25 });
    expect(ligne.chiffre_affaires).toBe(400);
  });
});

it('refuse les saisies invalides', () => {
  expect(['12', ' 0 ', '', '-3', '1.5', 'abc'].map(lireEntier)).toEqual([12, 0, null, null, null, null]);
});

it('utilise la date locale', () => {
  expect(dateLocale(new Date(2026, 0, 5, 0, 30))).toBe('2026-01-05');
});

it('calcule les totaux malgré les champs vides', () => {
  expect(totaux([{ chiffre_affaires: 300, depenses: null }, { depenses: 120 }]).benefice).toBe(180);
});

it('produit un CSV pour Excel', () => {
  const csv = versCSV([{ date: '2026-01-01', production: 1.5, ventes: 'a;"b"' }]);
  expect(csv.startsWith('\uFEFFDate;Production')).toBe(true);
  expect(csv.split('\r\n')[1]).toBe('2026-01-01;1,5;"a;""b""";;;;');
});
