import { IsBoolean, IsOptional, IsString, MinLength } from "class-validator";

export class AddressDto {
  @IsString()
  @MinLength(1)
  name!: string;

  @IsString()
  @MinLength(1)
  phone!: string;

  @IsString()
  @MinLength(1)
  fullAddress!: string;   

  @IsOptional()
  @IsBoolean()
  isDefault?: boolean;
}