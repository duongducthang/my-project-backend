import { Controller, Get, Post, Put, Delete, Body, Param, Query, Patch } from '@nestjs/common';
import { CaloriesService } from './calories.service';
import { CreateCalorieLogDto } from './dto/create-calorie-log.dto';
import { UpdateCalorieLogDto } from './dto/update-calorie-log.dto';

@Controller('calories')
export class CaloriesController {
  constructor(private readonly service: CaloriesService) {}

  // Lấy tất cả: GET /api/calories/logs
  @Get('logs')
  list(@Query() query: { page?: number; limit?: number }) {
    return this.service.list(query);
  }

  // THÊM MỚI: Lấy chi tiết 1 bản ghi: GET /api/calories/logs/:id
  // Đây là lý do bạn bị 404 khi gọi GET với ID
  @Get('logs/:id')
  getOne(@Param('id') id: string) {
    return this.service.findOne(id); // Giả sử service có hàm findOne
  }
  

  @Post('logs')
  create(@Body() dto: CreateCalorieLogDto) {
    return this.service.create(dto);
  }

  @Put('logs/:id')
  updateFull(@Param('id') id: string, @Body() dto: UpdateCalorieLogDto) {
    return this.service.update(id, dto);
  }

  @Patch('logs/:id')
  updatePartial(@Param('id') id: string, @Body() dto: UpdateCalorieLogDto) {
    return this.service.update(id, dto);
  }

  @Delete('logs/:id')
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}