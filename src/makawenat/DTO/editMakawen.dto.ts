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



export class EditMotabaaFanya {
  @IsString()
  @MinLength(1)
  @IsNotEmpty()
  bookNumber: string;

  @IsString()
  @MinLength(1)
  @IsNotEmpty()
  bookDate: string;

  @IsString()
  @MinLength(1)
  @IsNotEmpty()
  engazFany: string;

  @IsString()
  @MinLength(1)
  @IsNotEmpty()
  engazMokhatat: string;

  @IsString()
  @MinLength(1)
  @IsNotEmpty()
  mokef: string;

  @IsString()
  @IsOptional()
  notes?: string | null;

  @IsString()
  @IsOptional()
  nesbatEnheraf?: string | null;

  @IsString()
  @IsOptional()
  txtEstelamDate?: string | null;
}

export class EditMotabaaMalya {
  @IsString()
  @MinLength(1)
  @IsNotEmpty()
  SanadNumber: string;

 @IsDateString()
  @IsNotEmpty()
  SanadDate: string;

    @IsString()

  @MinLength(1)
  @IsNotEmpty()
  SanadType: string;

  @IsString()
  @MinLength(1)
  @IsNotEmpty()
  MablagMasrof: string;

  @IsString()
  @IsOptional()
  notes?: string | null;
}

export class EditMotabaaQanwnya {
  @IsString()
  @MinLength(1)
  @IsNotEmpty()
  txtMulhekName: string;

  @IsString()
  @MinLength(1)
  @IsNotEmpty()
  dtBookDate: string;

  @IsString()
  @MinLength(1)
  @IsNotEmpty()
  txtBookNumber: string;

  @IsString()
  @IsOptional()
  txtMablag?: string | null;

  @IsString()
  @IsOptional()
  txtMablagEstehdath?: string | null;

  @IsString()
  @IsOptional()
  txtModa: string | null;

  @IsString()
  @IsOptional()
  txtnotes: string | null;
}

export class EditMakawen {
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

  @IsString()
  @IsOptional()
  txtcompany?: string | null;

  @IsString()
  @IsOptional()
  txtakedNumber?: string | null;

  @IsString()
  @IsOptional()
  dtakedDate: string | null;

  @IsString()
  @IsOptional()
  txtContractName: string | null;

  @IsString()
  @IsOptional()
  txtMobashraDate: string | null;

  @IsString()
  @IsOptional()
  txtnotes: string | null;

  @IsArray()
  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => EditMotabaaFanya)
  motabaa_fanya: EditMotabaaFanya[];

  @IsArray()
  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => EditMotabaaMalya)
  motabaa_Maly: EditMotabaaMalya[];

  @IsArray()
  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => EditMotabaaQanwnya)
  motabaa_Qanwn: EditMotabaaQanwnya[];
}
