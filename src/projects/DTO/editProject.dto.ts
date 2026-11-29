import { Type } from 'class-transformer';
import {
  IsArray,
  IsDateString,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  isString,
  IsString,
  Min,
  MinLength,
  ValidateNested,
} from 'class-validator';

export class EditMakwenDto {
  //   @IsNumber()
  //   @IsNotEmpty()
  //   @Min(1)
  //   projectID: number;

  @IsString()
  @MinLength(1)
  @IsNotEmpty()
  @IsOptional()
  mukwenName?: string;

  @IsString()
  @MinLength(1)
  @IsNotEmpty()
  @IsOptional()
  KulfaTotal?: string;

  @IsString()
  @MinLength(1)
  @IsNotEmpty()
  @IsOptional()
  txtehala?: string;

  @IsOptional()
  @IsString()
  txtcompany?: string | null;

  @IsOptional()
  @IsString()
  txtakedNumber?: string | null;

  @IsOptional()
  @IsDateString()
  dtakedDate?: string | null;

  @IsOptional()
  @IsString()
  txtContractName?: string | null;

  @IsOptional()
  @IsDateString()
  txtMobashraDate?: string | null;

  @IsOptional()
  @IsString()
  txtnotes?: string | null;
}

export class EditProjectDto {
  @IsString()
  @MinLength(1)
  @IsNotEmpty()
  @IsOptional()
  Estethmar?: string;
  @IsString()
  @MinLength(1)
  @IsNotEmpty()
  @IsOptional()
  Bab?: string;
  @IsString()
  @MinLength(1)
  @IsNotEmpty()
  @IsOptional()
  Keshem?: string;
  @IsString()
  @MinLength(1)
  @IsNotEmpty()
  @IsOptional()
  Qataa?: string;
  @IsString()
  @MinLength(1)
  @IsNotEmpty()
  @IsOptional()
  Mada?: string;
  @IsString()
  @MinLength(1)
  @IsNotEmpty()
  @IsOptional()
  Nawaa?: string;
  @IsString()
  @MinLength(1)
  @IsNotEmpty()
  @IsOptional()
  Tasalsl?: string;
  @IsString()
  @MinLength(1)
  @IsNotEmpty()
  @IsOptional()
  proname?: string;
  @IsString()
  @MinLength(1)
  @IsNotEmpty()
  @IsOptional()
  KalfaEdrag?: string;
  @IsString()
  @MinLength(1)
  @IsNotEmpty()
  @IsOptional()
  Jehamostafed?: string;
  @IsString()
  @MinLength(1)
  @IsNotEmpty()
  @IsOptional()
  EdragYear?: string;
  @IsString()
  @IsOptional()
  notes?: string | null;
  @IsString()
  @MinLength(1)
  @IsNotEmpty()
  @IsOptional()
  currentKulfa?: string;

  @IsArray()
  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => EditMakwenDto)
  makwenat?: EditMakwenDto[];
}
