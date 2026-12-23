import React from 'react';
import { FaFileCsv } from 'react-icons/fa';
import { dateLocale, versCSV } from '../calculs';

export default function ExportCSV({ jours }) {
  const exporter = () => {
    const url = URL.createObjectURL(new Blob([versCSV(jours)], { type: 'text/csv;charset=utf-8' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = `usine-mouna-${dateLocale()}.csv`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <button onClick={exporter} disabled={!jours.length}>
      <FaFileCsv aria-hidden="true" />
      Exporter en CSV
    </button>
  );
}
