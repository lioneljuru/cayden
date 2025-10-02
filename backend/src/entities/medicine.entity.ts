import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
  Index,
} from 'typeorm';
import { Inventory } from './inventory.entity';
import { Transaction } from './transaction.entity';

@Entity('medicines')
@Index(['name'])
@Index(['genericName'])
@Index(['category'])
export class Medicine {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column()
  genericName: string;

  @Column({ nullable: true })
  brandName: string;

  @Column()
  category: string; // 'antibiotic', 'painkiller', 'vitamin', etc.

  @Column({ nullable: true })
  subCategory: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ nullable: true })
  dosageForm: string; // 'tablet', 'syrup', 'injection', etc.

  @Column({ nullable: true })
  strength: string; // '500mg', '10ml', etc.

  @Column({ nullable: true })
  manufacturer: string;

  @Column({ type: 'json', nullable: true })
  activeIngredients: string[];

  @Column({ type: 'json', nullable: true })
  sideEffects: string[];

  @Column({ type: 'json', nullable: true })
  contraindications: string[];

  @Column({ type: 'json', nullable: true })
  interactions: string[];

  @Column({ nullable: true })
  prescriptionRequired: boolean;

  @Column({ nullable: true })
  controlledSubstance: boolean;

  @Column({ type: 'json', nullable: true })
  storageConditions: {
    temperature: string;
    humidity: string;
    light: string;
  };

  @Column({ type: 'int', default: 0 })
  searchCount: number;

  @Column({ default: true })
  isActive: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  // Relations
  @OneToMany(() => Inventory, (inventory) => inventory.medicine)
  inventories: Inventory[];

  @OneToMany(() => Transaction, (transaction) => transaction.medicine)
  transactions: Transaction[];
}

