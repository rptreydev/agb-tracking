import { format, Logform } from 'winston';
import { inspect } from 'util';

const { combine, timestamp, printf, colorize, errors, splat } = format;

// ─── ANSI color helpers ────────────────────────────────────────────────────────
const RESET = '\x1b[0m';
const DIM   = '\x1b[2m';
const BOLD  = '\x1b[1m';

const LEVEL_STYLES: Record<string, string> = {
  error:   '\x1b[38;5;196m', // bright red
  warn:    '\x1b[38;5;220m', // amber
  info:    '\x1b[38;5;75m',  // sky blue
  verbose: '\x1b[38;5;141m', // lavender
  debug:   '\x1b[38;5;245m', // gray
};

const LEVEL_BADGES: Record<string, string> = {
  error:   ' ERR ',
  warn:    ' WRN ',
  info:    ' INF ',
  verbose: ' VRB ',
  debug:   ' DBG ',
};

const CONTEXT_COLOR = '\x1b[38;5;180m'; // warm tan

function badge(level: string): string {
  const color = LEVEL_STYLES[level] ?? '';
  const label = LEVEL_BADGES[level] ?? ` ${level.toUpperCase().padEnd(3)} `;
  return `${BOLD}${color}${label}${RESET}`;
}

function formatMeta(meta: Record<string, unknown>): string {
  const entries = Object.entries(meta);
  if (!entries.length) return '';
  return (
    '\n' +
    entries
      .map(([k, v]) => {
        const val =
          typeof v === 'object' ? inspect(v, { depth: 4, colors: true }) : String(v);
        return `  ${DIM}${k}:${RESET} ${val}`;
      })
      .join('\n')
  );
}

// ─── Development format — colored, human-readable ─────────────────────────────
export const devFormat: Logform.Format = combine(
  errors({ stack: true }),
  splat(),
  timestamp({ format: 'HH:mm:ss.SSS' }),
  printf((info) => {
    const { timestamp: ts, level, message, context, stack, ...meta } = info;

    const time   = `${DIM}${ts}${RESET}`;
    const lvlBadge = badge(level);
    const ctx    = context ? `${CONTEXT_COLOR}[${context}]${RESET}` : '';
    const msg    = `${LEVEL_STYLES[level] ?? ''}${message}${RESET}`;
    const err    = stack ? `\n${DIM}${stack}${RESET}` : '';

    // strip internal nest-winston keys from meta display
    const { ms: _ms, ...cleanMeta } = meta as Record<string, unknown>;
    const metaStr = formatMeta(cleanMeta);

    return `${time} ${lvlBadge} ${ctx} ${msg}${err}${metaStr}`;
  }),
);

// ─── Production format — structured JSON ──────────────────────────────────────
export const prodFormat: Logform.Format = combine(
  errors({ stack: true }),
  splat(),
  timestamp(),
  format.json(),
);
