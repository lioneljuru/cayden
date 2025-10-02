import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
  Index,
} from 'typeorm';
import { UserRole } from '../enums/user-role.enum';
import { Inventory } from './inventory.entity';
import { Transaction } from './transaction.entity';

@Entity('users')
@Index(['email'], { unique: true })
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

  @Column()
  firstName: string;

  @Column()
  lastName: string;

  @Column({
    type: 'enum',
    enum: UserRole,
    default: UserRole.PATIENT,
  })
  role: UserRole;

  @Column({ nullable: true })
  phoneNumber: string;

  @Column({ nullable: true })
  address: string;

  @Column({ nullable: true })
  city: string;

  @Column({ nullable: true })
  state: string;

  @Column({ nullable: true })
  zipCode: string;

  @Column({ nullable: true })
  country: string;

  @Column({ type: 'decimal', precision: 10, scale: 8, nullable: true })
  latitude: number;

  @Column({ type: 'decimal', precision: 11, scale: 8, nullable: true })
  longitude: number;

  @Column({ default: true })
  isActive: boolean;

  @Column({ nullable: true })
  lastLoginAt: Date;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  // Relations
  @OneToMany(() => Inventory, (inventory) => inventory.user)
  inventories: Inventory[];

  @OneToMany(() => Transaction, (transaction) => transaction.user)
  transactions: Transaction[];

  // Pharmacy/Hospital specific fields
  @Column({ nullable: true })
  licenseNumber: string;

  @Column({ nullable: true })
  businessName: string;

  @Column({ nullable: true })
  businessType: string; // 'pharmacy' | 'hospital' | 'clinic'

  // Supplier specific fields
  @Column({ nullable: true })
  supplierApiUrl: string;

  @Column({ nullable: true })
  supplierApiKey: string;

  @Column({ type: 'json', nullable: true })
  supplierConfig: Record<string, any>;
}

