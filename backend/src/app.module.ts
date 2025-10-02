import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

// Modules
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { MedicinesModule } from './medicines/medicines.module';
import { InventoryModule } from './inventory/inventory.module';
import { SearchModule } from './search/search.module';
import { SuppliersModule } from './suppliers/suppliers.module';
import { TransactionsModule } from './transactions/transactions.module';
import { AiModule } from './ai/ai.module';

// Entities
import { User } from './entities/user.entity';
import { Medicine } from './entities/medicine.entity';
import { Inventory } from './entities/inventory.entity';
import { Transaction } from './entities/transaction.entity';
import { Supplier } from './entities/supplier.entity';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      url: process.env.DATABASE_URL,
      entities: [User, Medicine, Inventory, Transaction, Supplier],
      synchronize: process.env.NODE_ENV === 'development',
      logging: process.env.NODE_ENV === 'development',
    }),

    AuthModule,
    UsersModule,
    MedicinesModule,
    InventoryModule,
    SearchModule,
    SuppliersModule,
    TransactionsModule,
    AiModule,
  ],
})
export class AppModule {}

