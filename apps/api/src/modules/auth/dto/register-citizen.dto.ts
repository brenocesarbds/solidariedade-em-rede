import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, MinLength } from 'class-validator';

export class RegisterCitizenDto {
    @ApiProperty({ example: 'Ana Ribeiro', minLength: 2 })
    @IsString()
    @MinLength(2)
    name: string

    @ApiProperty({ example: 'ana@email.com' })
    @IsEmail()
    email: string

    @ApiProperty({ example: '17987654321' })
    @IsString()
    phone: string

    @ApiProperty({ example: '123456', minLength: 6 })
    @MinLength(6)
    @IsString()
    password: string
}