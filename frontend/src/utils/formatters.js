// Helper utilities for formatting coordinates, sensor metrics, and exporting CSV/PDF reports

export function formatCoordinates(lat, lng) {
  if (lat === undefined || lng === undefined || lat === null || lng === null) {
    return 'No GPS Fix';
  }
  return `${Number(lat).toFixed(4)}, ${Number(lng).toFixed(4)}`;
}

export function getSeverityFromReadings(vibration, audio, thresholds) {
  if (vibration >= thresholds.vibrationCritical && audio >= thresholds.audioCritical) {
    return 'Critical';
  }
  if (vibration >= thresholds.vibrationWarning || audio >= thresholds.audioWarning) {
    return 'Warning';
  }
  return 'Normal';
}

export function calculateDetectionConfidence(vibration, audio, durationSec, thresholds) {
  const vibRatio = Math.min(vibration / thresholds.vibrationCritical, 1.25);
  const audRatio = Math.min(audio / thresholds.audioCritical, 1.25);
  const durBonus = Math.min(durationSec / thresholds.sustainedDurationSec, 1.2) * 15;
  const rawScore = (vibRatio * 42) + (audRatio * 42) + durBonus;
  return Math.max(5, Math.min(99, Math.round(rawScore)));
}

export function exportToCsv(filename, rows) {
  if (!rows || !rows.length) return;
  const headers = Object.keys(rows[0]);
  const csvContent = [
    headers.join(','),
    ...rows.map((row) =>
      headers
        .map((fieldName) => {
          const val = row[fieldName] === null || row[fieldName] === undefined ? '' : String(row[fieldName]);
          return `"${val.replace(/"/g, '""')}"`;
        })
        .join(',')
    ),
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
