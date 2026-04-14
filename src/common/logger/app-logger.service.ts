import { Injectable, LoggerService, Scope } from '@nestjs/common';
import { winstonInstance } from './winston.instance';

@Injectable({ scope: Scope.TRANSIENT })
export class AppLogger implements LoggerService {
  private context = 'App';

  setContext(context: string): this {
    this.context = context;
    return this;
  }

  log(message: string, meta?: Record<string, unknown>): void {
    winstonInstance.info(message, { context: this.context, ...meta });
  }

  error(message: string, trace?: string, meta?: Record<string, unknown>): void {
    winstonInstance.error(message, { context: this.context, stack: trace, ...meta });
  }

  warn(message: string, meta?: Record<string, unknown>): void {
    winstonInstance.warn(message, { context: this.context, ...meta });
  }

  debug(message: string, meta?: Record<string, unknown>): void {
    winstonInstance.debug(message, { context: this.context, ...meta });
  }

  verbose(message: string, meta?: Record<string, unknown>): void {
    winstonInstance.verbose(message, { context: this.context, ...meta });
  }

  // ─── GPS-specific convenience methods ───────────────────────────────────────

  tcp(message: string, meta?: Record<string, unknown>): void {
    winstonInstance.verbose(message, { context: 'TCP', ...meta });
  }

  gps(message: string, meta?: Record<string, unknown>): void {
    winstonInstance.debug(message, { context: 'GPS', ...meta });
  }

  position(imei: string, lat: number, lng: number, speed: number | null): void {
    winstonInstance.debug('Position received', {
      context: 'GPS',
      imei,
      lat: lat.toFixed(6),
      lng: lng.toFixed(6),
      speed: speed !== null ? `${speed} km/h` : 'n/a',
    });
  }
}
