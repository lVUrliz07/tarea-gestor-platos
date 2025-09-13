import { IsString, IsNumber, IsBoolean, Min, IsInt } from 'class-validator';

export class CreatePlatoDto {
  @IsString()
  name: string;

  @IsString()
  description: string;

  @IsNumber()
  @Min(0.01)
  price: number;

  @IsInt()
  categoryId: number;

  @IsBoolean()
  available: boolean = true;
}
