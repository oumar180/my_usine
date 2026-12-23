const nombre = new Intl.NumberFormat('fr-FR');
export const n = (v) => nombre.format(v ?? 0);
export const fg = (v) => `${n(v)} FG`;

const enDate = (iso) => new Date(`${iso}T12:00:00`);
export const jourCourt = (iso) =>
  enDate(iso).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });
export const jourLong = (iso) =>
  enDate(iso).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
