import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  UseGuards,
  Request,
} from '@nestjs/common';
import { InventoryService } from './inventory.service';
import { CreateInventoryDto } from './dto/create-inventory.dto';
import { UpdateInventoryDto } from './dto/update-inventory.dto';
import { AdjustStockDto } from './dto/adjust-stock.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('inventory')
@UseGuards(JwtAuthGuard)
export class InventoryController {
  constructor(private readonly inventoryService: InventoryService) {}

  @Post()
  create(@Request() req, @Body() createInventoryDto: CreateInventoryDto) {
    return this.inventoryService.create(req.user.id, createInventoryDto);
  }

  @Get()
  findAll(
    @Request() req,
    @Query('includeExpired') includeExpired?: boolean,
  ) {
    return this.inventoryService.findAll(req.user.id, includeExpired);
  }

  @Get('summary')
  getSummary(@Request() req) {
    return this.inventoryService.getInventorySummary(req.user.id);
  }

  @Get('low-stock')
  getLowStockItems(@Request() req) {
    return this.inventoryService.getLowStockItems(req.user.id);
  }

  @Get('expiring')
  getExpiringItems(
    @Request() req,
    @Query('days') days?: number,
  ) {
    return this.inventoryService.getExpiringItems(req.user.id, days);
  }

  @Get(':id')
  findOne(@Request() req, @Param('id') id: string) {
    return this.inventoryService.findOne(req.user.id, id);
  }

  @Patch(':id')
  update(
    @Request() req,
    @Param('id') id: string,
    @Body() updateInventoryDto: UpdateInventoryDto,
  ) {
    return this.inventoryService.update(req.user.id, id, updateInventoryDto);
  }

  @Patch(':id/adjust-stock')
  adjustStock(
    @Request() req,
    @Param('id') id: string,
    @Body() adjustStockDto: AdjustStockDto,
  ) {
    return this.inventoryService.adjustStock(req.user.id, id, adjustStockDto);
  }

  @Delete(':id')
  remove(@Request() req, @Param('id') id: string) {
    return this.inventoryService.remove(req.user.id, id);
  }
}




