import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
} from 'typeorm';

@Entity('suppliers')
@Index(['name'])
@Index(['isActive'])
export class Supplier {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column({ nullable: true })
  description: string;

  @Column()
  apiUrl: string;

  @Column({ nullable: true })
  apiKey: string;

  @Column({ nullable: true })
  apiSecret: string;

  @Column({ type: 'json', nullable: true })
  apiConfig: {
    authType: 'bearer' | 'basic' | 'api_key' | 'oauth2';
    headers: Record<string, string>;
    rateLimit: {
      requestsPerMinute: number;
      requestsPerHour: number;
    };
    endpoints: {
      medicines: string;
      inventory: string;
      orders: string;
      stock: string;
    };
  };

  @Column({ type: 'json', nullable: true })
  supportedOperations: {
    readInventory: boolean;
    updateInventory: boolean;
    createOrder: boolean;
    trackOrder: boolean;
    getMedicines: boolean;
  };

  @Column({ default: true })
  isActive: boolean;

  @Column({ default: false })
  isIntegrated: boolean;

  @Column({ type: 'timestamp', nullable: true })
  lastSyncAt: Date;

  @Column({ type: 'json', nullable: true })
  syncStatus: {
    lastSync: Date;
    status: 'success' | 'error' | 'pending';
    errorMessage: string;
    recordsSynced: number;
  };

  @Column({ type: 'text', nullable: true })
  notes: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  // Relations
  // Note: Suppliers are independent entities, not directly related to users
}

