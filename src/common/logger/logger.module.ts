import { Global, Module } from '@nestjs/common';
import { WinstonModule } from 'nest-winston';
import { AppLogger } from './app-logger.service';
import { winstonInstance } from './winston.instance';

@Global()
@Module({
  imports: [
    WinstonModule.forRoot({ instance: winstonInstance }),
  ],
  providers: [AppLogger],
  exports: [AppLogger, WinstonModule],
})
export class LoggerModule {}
