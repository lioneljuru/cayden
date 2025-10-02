import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SearchService } from './search.service';
import { SearchController } from './search.controller';
import { Medicine } from '../entities/medicine.entity';
import { Inventory } from '../entities/inventory.entity';
import { User } from '../entities/user.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Medicine, Inventory, User])],
  providers: [SearchService],
  controllers: [SearchController],
})
export class SearchModule {}




