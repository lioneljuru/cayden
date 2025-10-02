import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
  Index,
} from 'typeorm';
import { User } from './user.entity';
import { Medicine } from './medicine.entity';

@Entity('inventories')
@Index(['user', 'medicine'], { unique: true })
@Index(['expirationDate'])
@Index(['lastRestockedAt'])
export class Inventory {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('uuid')
  userId: string;

  @Column('uuid')
  medicineId: string;

  @Column({ type: 'int', default: 0 })
  currentStock: number;

  @Column({ type: 'int', default: 0 })
  minimumStock: number;

  @Column({ type: 'int', default: 0 })
  maximumStock: number;

  @Column({ type: 'int', default: 0 })
  reorderPoint: number;

  @Column({ type: 'int', default: 0 })
  reorderQuantity: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  unitPrice: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  sellingPrice: number;

  @Column({ type: 'date', nullable: true })
  expirationDate: Date;

  @Column({ type: 'date', nullable: true })
  lastRestockedAt: Date;

  @Column({ type: 'date', nullable: true })
  lastUpdatedAt: Date;

  @Column({ type: 'json', nullable: true })
  batchInfo: {
    batchNumber: string;
    supplier: string;
    receivedDate: Date;
    expiryDate: Date;
  };

  @Column({ type: 'json', nullable: true })
  location: {
    shelf: string;
    section: string;
    position: string;
  };

  @Column({ default: true })
  isActive: boolean;

  @Column({ type: 'text', nullable: true })
  notes: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  // Relations
  @ManyToOne(() => User, (user) => user.inventories)
  @JoinColumn({ name: 'userId' })
  user: User;

  @ManyToOne(() => Medicine, (medicine) => medicine.inventories)
  @JoinColumn({ name: 'medicineId' })
  medicine: Medicine;

  // Computed properties
  get isLowStock(): boolean {
    return this.currentStock <= this.reorderPoint;
  }

  get isOutOfStock(): boolean {
    return this.currentStock <= 0;
  }

  get isExpired(): boolean {
    return this.expirationDate && this.expirationDate < new Date();
  }

  get isExpiringSoon(): boolean {
    if (!this.expirationDate) return false;
    const thirtyDaysFromNow = new Date();
    thirtyDaysFromNow.setDate(thirtyDaysFromNow.getDate() + 30);
    return this.expirationDate <= thirtyDaysFromNow;
  }
}

