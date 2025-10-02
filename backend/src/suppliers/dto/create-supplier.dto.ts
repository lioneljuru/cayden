import {
  IsString,
  IsOptional,
  IsObject,
  IsBoolean,
  IsArray,
} from 'class-validator';

export class CreateSupplierDto {
  @IsString()
  name: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsString()
  apiUrl: string;

  @IsOptional()
  @IsString()
  apiKey?: string;

  @IsOptional()
  @IsString()
  apiSecret?: string;

  @IsOptional()
  @IsObject()
  apiConfig?: {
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

  @IsOptional()
  @IsObject()
  supportedOperations?: {
    readInventory: boolean;
    updateInventory: boolean;
    createOrder: boolean;
    trackOrder: boolean;
    getMedicines: boolean;
  };

  @IsOptional()
  @IsString()
  notes?: string;
}




