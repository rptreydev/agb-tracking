import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { AppLogger } from '../common/logger';
import { CreatePositionDto } from './dto/create-position.dto';
import { Position, PositionDocument } from './schemas/position.schema';

@Injectable()
export class PositionsService {
  constructor(
    @InjectModel(Position.name)
    private readonly positionModel: Model<PositionDocument>,
    private readonly logger: AppLogger,
  ) {
    this.logger.setContext('PositionsService');
  }

  async create(dto: CreatePositionDto): Promise<Position> {
    const doc = await this.positionModel.create(dto);
    this.logger.position(
      dto.deviceId ?? 'unknown',
      dto.latitude,
      dto.longitude,
      dto.speedKmh ?? null,
    );
    return doc;
  }

  async findAll(deviceId?: string): Promise<Position[]> {
    const filter = { deletedAt: null, ...(deviceId ? { deviceId } : {}) };
    return this.positionModel.find(filter).sort({ recordedAt: -1 }).limit(100).lean();
  }
}
