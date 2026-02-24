import {
  IsEmail,
  IsNotEmpty,
  IsMongoId,
  MinLength,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateUserDto {

  @ApiProperty({ example: 'John Doe' })
  @IsNotEmpty()
  name: string;

  @ApiProperty({ example: 'john@example.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'strongpassword123', minLength: 6 })
  @MinLength(6)
  password: string;

  @ApiProperty({ example: '65c7f91b9b7e2e34d91b1111' })
  @IsMongoId()
  role: string;
}