import {
  IsString,
  IsNumber,
  IsOptional,
  IsDateString,
  IsUUID,
  Min,
  IsObject,
} from 'class-validator';

export class CreateInventoryDto {
  @IsUUID()
  medicineId: string;

  @IsNumber()
  @Min(0)
  currentStock: number;

  @IsNumber()
  @Min(0)
  minimumStock: number;

  @IsNumber()
  @Min(0)
  maximumStock: number;

  @IsNumber()
  @Min(0)
  reorderPoint: number;

  @IsNumber()
  @Min(0)
  reorderQuantity: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  unitPrice?: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  sellingPrice?: number;

  @IsOptional()
  @IsDateString()
  expirationDate?: string;

  @IsOptional()
  @IsObject()
  batchInfo?: {
    batchNumber: string;
    supplier: string;
    receivedDate: string;
    expiryDate: string;
  };

  @IsOptional()
  @IsObject()
  location?: {
    shelf: string;
    section: string;
    position: string;
  };

  @IsOptional()
  @IsString()
  notes?: string;
}




