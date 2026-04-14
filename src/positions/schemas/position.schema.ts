import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type PositionDocument = Position & Document;

@Schema({ timestamps: true, collection: 'positions' })
export class Position {
  @Prop({ required: true, type: Number })
  latitude: number;

  @Prop({ required: true, type: Number })
  longitude: number;

  @Prop({ type: Number, default: null })
  speedKmh: number | null;

  @Prop({ type: String, default: null })
  deviceId: string | null;

  @Prop({ type: Date, default: () => new Date() })
  recordedAt: Date;

  @Prop({ type: Date, default: null })
  deletedAt: Date | null;
}

export const PositionSchema = SchemaFactory.createForClass(Position);

PositionSchema.index({ deviceId: 1, recordedAt: -1 });
