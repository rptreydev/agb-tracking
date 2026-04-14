import { IsNumber, IsOptional, IsString, Max, Min } from 'class-validator';

export class CreatePositionDto {
  @IsNumber()
  @Min(-90)
  @Max(90)
  latitude: number;

  @IsNumber()
  @Min(-180)
  @Max(180)
  longitude: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  speedKmh?: number;

  @IsOptional()
  @IsString()
  deviceId?: string;

  @IsOptional()
  recordedAt?: Date;
}
