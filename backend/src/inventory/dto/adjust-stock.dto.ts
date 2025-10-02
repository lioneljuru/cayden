import { IsNumber, IsString, IsOptional } from 'class-validator';

export class AdjustStockDto {
  @IsNumber()
  quantity: number; // Positive for stock in, negative for stock out

  @IsOptional()
  @IsString()
  reason?: string;

  @IsOptional()
  @IsString()
  notes?: string;
}




