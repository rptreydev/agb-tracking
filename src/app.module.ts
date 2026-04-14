import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { LoggerModule } from './common/logger';
import { winstonInstance } from './common/logger/winston.instance';
import { HealthController } from './health.controller';
import { PositionsModule } from './positions/positions.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    LoggerModule,
    PositionsModule,
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        uri: config.get<string>('MONGODB_URI'),
        dbName: config.get<string>('MONGODB_DB'),
        connectionFactory: (connection) => {
          const db = config.get<string>('MONGODB_DB');

          const logConnected = () =>
            winstonInstance.info('MongoDB connected', { context: 'MongoDB', db });

          // readyState 1 = already connected when factory runs
          if (connection.readyState === 1) {
            logConnected();
          } else {
            connection.on('connected', logConnected);
            connection.on('open', logConnected);
          }

          connection.on('disconnected', () =>
            winstonInstance.warn('MongoDB disconnected', { context: 'MongoDB' }),
          );
          connection.on('error', (err: Error) =>
            winstonInstance.error('MongoDB error', { context: 'MongoDB', stack: err.message }),
          );

          return connection;
        },
      }),
    }),
  ],
  controllers: [HealthController],
})
export class AppModule {}
