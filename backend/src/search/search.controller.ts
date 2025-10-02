import {
  Controller,
  Get,
  Query,
  UseGuards,
  Request,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { SearchService } from './search.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { SearchDto } from './dto/search.dto';
import { Public } from '../auth/decorators/public.decorator';

@Controller('search')
export class SearchController {
  constructor(private readonly searchService: SearchService) {}

  @Get('medicines')
  @Public()
  @HttpCode(HttpStatus.OK)
  async searchMedicines(@Query() searchDto: SearchDto) {
    return this.searchService.searchMedicines(searchDto);
  }

  @Get('categories')
  @Public()
  async getCategories() {
    return this.searchService.getMedicineCategories();
  }

  @Get('popular')
  @Public()
  async getPopularMedicines(@Query('limit') limit?: number) {
    return this.searchService.getPopularMedicines(limit);
  }
}




