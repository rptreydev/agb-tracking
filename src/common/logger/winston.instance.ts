import { createLogger, transports } from 'winston';
import { devFormat, prodFormat } from './logger.formats';

const isDev = process.env.NODE_ENV !== 'production';

export const winstonInstance = createLogger({
  level: isDev ? 'debug' : 'info',
  transports: [
    new transports.Console({
      format: isDev ? devFormat : prodFormat,
    }),
  ],
});
