import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { CreatePositionDto } from './dto/create-position.dto';
import { PositionsService } from './positions.service';

@Controller('positions')
export class PositionsController {
  constructor(private readonly positionsService: PositionsService) {}

  @Post()
  create(@Body() dto: CreatePositionDto) {
    return this.positionsService.create(dto);
  }

  @Get()
  findAll(@Query('deviceId') deviceId?: string) {
    return this.positionsService.findAll(deviceId);
  }
}
