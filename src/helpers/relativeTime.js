const UNITS = [
  { unit: "year", ms: 365 * 24 * 60 * 60 * 1000 },
  { unit: "month", ms: 30 * 24 * 60 * 60 * 1000 },
  { unit: "week", ms: 7 * 24 * 60 * 60 * 1000 },
  { unit: "day", ms: 24 * 60 * 60 * 1000 },
  { unit: "hour", ms: 60 * 60 * 1000 },
  { unit: "minute", ms: 60 * 1000 },
];

const formatter = new Intl.RelativeTimeFormat("pt-BR", { numeric: "auto" });

/**
 * Tempo decorrido em português ("agora", "há 5 minutos", "ontem", "há 2
 * semanas"), com plural certo.
 *
 * @param {string|number|Date} date Data no passado.
 * @param {Date} [now] Referência (útil em testes).
 * @returns {string} Texto relativo, ou "" se a data for inválida.
 */
export function formatRelativeTime(date, now = new Date()) {
  const time = new Date(date).getTime();
  if (!Number.isFinite(time)) return "";

  const diff = now.getTime() - time;
  if (diff < 60 * 1000) return "agora";

  const { unit, ms } = UNITS.find((u) => diff >= u.ms);
  return formatter.format(-Math.floor(diff / ms), unit);
}
