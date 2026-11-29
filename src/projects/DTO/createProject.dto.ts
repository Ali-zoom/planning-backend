import { Type } from 'class-transformer';
import {
  IsArray,
  IsDateString,
  IsInt,
  IsNotEmpty,
  IsOptional,
  isString,
  IsString,
  MinLength,
  ValidateNested,
} from 'class-validator';

export class MakwenDto {
  @IsString()
  @MinLength(1)
  @IsNotEmpty()
  mukwenName: string;

  @IsString()
  @MinLength(1)
  @IsNotEmpty()
  KulfaTotal: string;

  @IsString()
  @MinLength(1)
  @IsNotEmpty()
  txtehala: string;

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

export class CreateProjectDto {
  @IsString()
  @MinLength(1)
  @IsNotEmpty()
  Estethmar: string;
  @IsString()
  @MinLength(1)
  @IsNotEmpty()
  Bab: string;
  @IsString()
  @MinLength(1)
  @IsNotEmpty()
  Keshem: string;
  @IsString()
  @MinLength(1)
  @IsNotEmpty()
  Qataa: string;
  @IsString()
  @MinLength(1)
  @IsNotEmpty()
  Mada: string;
  @IsString()
  @MinLength(1)
  @IsNotEmpty()
  Nawaa: string;
  @IsString()
  @MinLength(1)
  @IsNotEmpty()
  Tasalsl: string;
  @IsString()
  @MinLength(1)
  @IsNotEmpty()
  proname: string;
  @IsString()
  @MinLength(1)
  @IsNotEmpty()
  KalfaEdrag: string;
  @IsString()
  @MinLength(1)
  @IsNotEmpty()
  Jehamostafed: string;
  @IsString()
  @MinLength(1)
  @IsNotEmpty()
  EdragYear: string;
  @IsString()
  @IsOptional()
  notes?: string | null;
  @IsString()
  @MinLength(1)
  @IsNotEmpty()
  currentKulfa: string;

  @IsArray()
  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => MakwenDto)
  makwenat?: MakwenDto[];
}
